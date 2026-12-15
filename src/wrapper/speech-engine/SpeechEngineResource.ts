import { createHash, createHmac } from "node:crypto";
import type { IncomingMessage, Server as HttpServer } from "node:http";
import type { Duplex } from "node:stream";
import WebSocket from "ws";
import type { BaseClientOptions, NormalizedClientOptions } from "../../BaseClient";
import * as core from "../../core";
import type * as ElevenLabs from "../../api/types";
import { SpeechEngineClient } from "../../api/resources/speechEngine/client/Client";
import { ElevenLabsError } from "../../errors";
import { isAbortError, type SpeechEngineCallbacks } from "./types";
import { SpeechEngineSession } from "./SpeechEngineSession";
import { SpeechEngineAttachment } from "./SpeechEngineAttachment";
import {
    AUTH_SCHEME_HS256,
    AUTH_SCHEME_MLDSA,
    AUTH_SCHEME_NONE,
    type AuthScheme,
    errorMessage,
    type HeaderSource,
    headerValue,
    LEGACY_HEADER,
    MLDSA_MIN_NODE,
    mldsaAvailable,
    pinnedUpstreamAuth,
    SIGNATURE_HEADER,
    SpeechEngineConfigError,
    UpstreamAuth,
    verifySpeechEngineSignature,
    WS_URL_ENV,
    wsUrlFromEnv,
} from "./upstreamAuth";

/** @internal */
export const REFRESH_INTERVAL_MS = 3600_000;
/** @internal Tests shorten these. */
export const timing: { startupRetryDelaysMs: number[] } = { startupRetryDelaysMs: [1000, 2000, 4000, 8000, 15000] };

/**
 * Represents a speech engine instance. Returned by `elevenlabs.speechEngine.get()`.
 *
 * Use `engine.attach(httpServer, path, callbacks)` to integrate with an existing
 * HTTP server, or drop down to `engine.verifyRequest()` and `engine.createSession()`
 * for full control.
 *
 * Incoming connections are verified with the ML-DSA-44 keys in the engine's
 * `upstream_auth`, which `attach()` refreshes hourly. To pin keys instead, set
 * `ELEVENLABS_SPEECH_ENGINE_UPSTREAM_AUTH`. Below Node.js 24.6, which has no
 * ML-DSA-44, the deprecated HS256 header is checked with the client's API key.
 *
 * @example
 * ```typescript
 * const engine = await elevenlabs.speechEngine.get("seng_123");
 *
 * engine.attach(httpServer, "/api/speech-engine/ws", {
 *     async onTranscript(transcript, signal, session) {
 *         session.sendResponse(await llm.generate(transcript, { signal }));
 *     },
 * });
 * ```
 */
export class SpeechEngineResource {
    readonly engineId: string;

    /**
     * Full configuration returned by the API. Populated when the resource is
     * returned from `create()`, `get()`, or `update()`, and by key refreshes.
     *
     * `undefined` when using the `attach()` shortcut directly until its first
     * key fetch completes.
     */
    config: Omit<ElevenLabs.SpeechEngineResponse, "speechEngineId"> | undefined;

    /** @internal */
    readonly _options: NormalizedClientOptions<BaseClientOptions>;

    private canonicalId: string | undefined;
    private readonly pinned: UpstreamAuth | undefined;
    private fetched: UpstreamAuth | undefined;
    /** Decided once: pinned keys never fall back; elsewhere Node < 24.6 keeps the pre-ML-DSA HS256 check. */
    private readonly hs256Fallback: boolean;
    /** Built without an API response (the `attach(id, ...)` shortcut, which made no API call before ML-DSA-44). */
    private readonly withoutResponse: boolean;
    /** Set when such a resource can't read the engine (e.g. a restricted API key): it keeps the HS256 check. */
    private unreadableEngine = false;
    private keyLoad: Promise<void> | undefined;
    private keyLoadController: AbortController | undefined;
    private keyLoadUsers = 0;
    private legacyWarned = false;

    /** @internal */
    constructor(
        engineId: string,
        options: NormalizedClientOptions<BaseClientOptions>,
        response?: ElevenLabs.SpeechEngineResponse,
    ) {
        this.engineId = engineId;
        this._options = options;
        this.pinned = pinnedUpstreamAuth(undefined);
        this.hs256Fallback = this.pinned === undefined && !mldsaAvailable();
        this.withoutResponse = response === undefined;
        if (response) {
            this.setResponse(response);
            this.fetched = this.parseResponseAuth(response);
        }
    }

    /**
     * Attach to an existing HTTP server and begin accepting Speech Engine
     * connections at the given path.
     *
     * Handles WebSocket upgrades, path routing, and request verification
     * automatically, and refreshes the engine's `upstream_auth` keys hourly.
     * Returns a `SpeechEngineAttachment` whose `.close()` stops accepting
     * connections without affecting the HTTP server.
     *
     * @example
     * ```typescript
     * engine.attach(httpServer, "/api/speech-engine/ws", {
     *     async onTranscript(transcript, signal, session) {
     *         const stream = await openai.responses.create({ model: "gpt-4o", input: transcript, stream: true }, { signal });
     *         session.sendResponse(stream);
     *     },
     * });
     * ```
     */
    attach(
        httpServer: HttpServer,
        path: string,
        handler: SpeechEngineCallbacks,
    ): SpeechEngineAttachment {
        const debug = handler.debug ?? false;
        const disableAuth = handler.disableAuth ?? false;
        const log = debug ? (...args: unknown[]) => console.log("[SpeechEngine]", ...args) : () => {};

        let background: { ready: Promise<void>; stop: () => Promise<void> } | undefined;
        if (disableAuth) {
            console.warn(
                "[SpeechEngine] authentication is disabled on attach() — incoming connections will NOT be verified. " +
                "Make sure the server is protected by either IP allowlist restricting traffic to ElevenLabs or using custom header values.",
            );
        } else if (this.usesSignature()) {
            background = this.startKeyManagement();
        } else {
            this.warnLegacy();
        }

        const wss = new WebSocket.Server({ noServer: true });

        const upgradeListener = async (req: IncomingMessage, socket: Duplex, head: Buffer) => {
            const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
            log(`upgrade request: ${req.method} ${url.pathname}`);

            if (url.pathname !== path) {
                log(`path mismatch: expected ${path}, got ${url.pathname} — skipping`);
                return;
            }

            if (disableAuth) {
                log("auth disabled, upgrading connection without verification");
            } else {
                let reason: string | null;
                try {
                    reason = await this.checkRequest(req);
                } catch (err) {
                    // A setup error (e.g. pinned keys without ML-DSA-44): no connection can be verified.
                    console.error(`[SpeechEngine] cannot verify connections: ${errorMessage(err)}`);
                    reject(socket, 500, "Internal Server Error");
                    return;
                }
                if (reason !== null) {
                    log(`rejected connection — ${reason}`);
                    reject(socket, 401, "Unauthorized");
                    return;
                }
                log("upgrading connection to WebSocket");
            }

            wss.handleUpgrade(req, socket, head, (ws) => {
                log("WebSocket connection established");
                wss.emit("connection", ws);
            });
        };

        httpServer.on("upgrade", upgradeListener);

        wss.on("connection", (ws: WebSocket) => {
            log("creating new session");
            // Decided per connection: the attach(id, ...) shortcut falls back to HS256 if it can't read the engine.
            const authScheme: AuthScheme = disableAuth ? AUTH_SCHEME_NONE : this.usesSignature() ? AUTH_SCHEME_MLDSA : AUTH_SCHEME_HS256;
            const session = this.createSession(ws, { debug, authScheme });
            this.wireHandler(session, handler);
        });

        log(`listening for WebSocket upgrades on ${path}`);
        return new SpeechEngineAttachment(wss, httpServer, upgradeListener as (...args: unknown[]) => void, background);
    }

    /**
     * Verify that an incoming HTTP upgrade request is a legitimate connection
     * from the ElevenLabs Speech Engine API.
     *
     * Checks the `X-ElevenLabs-Speech-Engine-Signature` ML-DSA-44 JWT against
     * the engine's `upstream_auth` keys, issuer, engine ID and `ws_url`. Below
     * Node.js 24.6 (no ML-DSA-44), and when no keys are pinned, checks the
     * deprecated HS256 header with the client's API key instead.
     * A rejection is logged with `console.warn`.
     *
     * Only needed when managing the WebSocket upgrade yourself; then also call
     * `refreshUpstreamAuth()` periodically to pick up rotated keys. When using
     * `engine.attach()`, verification is handled automatically.
     *
     * @throws SpeechEngineConfigError when keys are pinned but ML-DSA-44 is
     *     unavailable: a setup error, not a bad request.
     */
    async verifyRequest(req: HeaderSource): Promise<boolean> {
        const reason = await this.checkRequest(req);
        if (reason !== null) {
            console.warn(`[SpeechEngine] speech engine ${this.engineId}: rejected connection: ${reason}`);
        }
        return reason === null;
    }

    /** Re-fetch the engine and its `upstream_auth`; keeps the current keys if the new ones are unusable. */
    async refreshUpstreamAuth(options?: { abortSignal?: AbortSignal }): Promise<void> {
        const client = new SpeechEngineClient(this._options);
        const response = await client.get(this.engineId, { abortSignal: options?.abortSignal });
        this.setResponse(response);
        const fetched = this.parseResponseAuth(response);
        if (fetched !== undefined) {
            this.fetched = fetched;
        } else if (this.fetched !== undefined) {
            console.warn(
                `[SpeechEngine] speech engine ${this.engineId}: refresh returned no upstream_auth keys; keeping the current ones`,
            );
        }
    }

    /**
     * Wrap an accepted WebSocket in a `SpeechEngineSession`.
     *
     * Only needed when managing the WebSocket upgrade yourself. When using
     * `engine.attach()`, sessions are created automatically. Pass `authScheme`
     * (how you verified the connection) to report it to ElevenLabs.
     */
    createSession(ws: WebSocket, options?: { debug?: boolean; authScheme?: AuthScheme }): SpeechEngineSession {
        return new SpeechEngineSession(ws, options);
    }

    /** @internal Returns `null` when the request is valid, or the reason when rejected; throws on setup errors. */
    private async checkRequest(req: HeaderSource): Promise<string | null> {
        try {
            if (this.usesSignature() && this.pinned === undefined && this.fetched === undefined) {
                try {
                    await this.ensureKeys(); // may switch the attach(id, ...) shortcut to HS256
                } catch (err) {
                    return `no upstream_auth keys loaded: ${errorMessage(err)}`;
                }
            }
            if (this.usesSignature()) {
                this.verifySignatureHeaders(req);
            } else {
                await this.verifyLegacyHeaders(req);
            }
            return null;
        } catch (err) {
            if (err instanceof SpeechEngineConfigError) throw err;
            return errorMessage(err);
        }
    }

    private usesSignature(): boolean {
        return this.pinned !== undefined || (!this.hs256Fallback && !this.unreadableEngine);
    }

    private verifySignatureHeaders(req: HeaderSource): void {
        const auth = this.pinned ?? this.fetched;
        if (auth === undefined) {
            throw new Error("no upstream_auth keys loaded; call refreshUpstreamAuth()");
        }
        auth.requireKeys(); // SpeechEngineConfigError, whatever the request, where ML-DSA-44 is unavailable
        const value = headerValue(req, SIGNATURE_HEADER);
        if (!value) {
            throw new Error("missing X-ElevenLabs-Speech-Engine-Signature header");
        }
        const wsUrl = this.wsUrl();
        if (wsUrl === undefined) {
            throw new Error(`no ws_url to check the token's audience against; set ${WS_URL_ENV}`);
        }
        verifySpeechEngineSignature(value, auth, { wsUrl, speechEngineId: this.canonicalEngineId() });
    }

    private async verifyLegacyHeaders(req: HeaderSource): Promise<void> {
        this.warnLegacy();
        const apiKey = await core.Supplier.get(this._options.apiKey);
        if (!apiKey) {
            throw new Error("no API key to verify the HS256 header with");
        }
        const value = headerValue(req, LEGACY_HEADER);
        if (!value) {
            throw new Error("missing X-Elevenlabs-Speech-Engine-Authorization header");
        }
        verifySpeechEngineJwt(value, apiKey);
    }

    private warnLegacy(): void {
        // The unreadable-engine fallback has already logged its own error.
        if (this.legacyWarned || !this.hs256Fallback) return;
        this.legacyWarned = true;
        console.warn(
            "[SpeechEngine] verifying the deprecated HS256 header signed with your API key, because this Node.js " +
            `(${process.version}) has no ML-DSA-44. Upgrade to Node.js ${MLDSA_MIN_NODE} or later to verify the ` +
            "ML-DSA-44 signature instead.",
        );
    }

    /** The `seng_` ID tokens carry; `engineId` may be the `agent_` alias it was looked up by. */
    private canonicalEngineId(): string {
        return this.canonicalId ?? this.engineId;
    }

    private wsUrl(): string | undefined {
        return this.config?.speechEngine?.wsUrl || wsUrlFromEnv();
    }

    private setResponse(response: ElevenLabs.SpeechEngineResponse): void {
        const { speechEngineId, ...config } = response;
        this.canonicalId = typeof speechEngineId === "string" && speechEngineId ? speechEngineId : this.canonicalId;
        this.config = config;
    }

    private parseResponseAuth(response: ElevenLabs.SpeechEngineResponse): UpstreamAuth | undefined {
        // Untyped until the API definition is regenerated; accept the future typed field too.
        const raw = response as unknown as { upstream_auth?: unknown; upstreamAuth?: unknown };
        try {
            return UpstreamAuth.parse(raw.upstream_auth ?? raw.upstreamAuth ?? {});
        } catch (err) {
            console.warn(`[SpeechEngine] speech engine ${this.engineId}: ignoring unusable upstream_auth: ${errorMessage(err)}`);
            return undefined;
        }
    }

    /** Load keys once (single flight); a failed load stays failed until a refresh succeeds. */
    private ensureKeys(): Promise<void> {
        if (this.pinned !== undefined || this.fetched !== undefined) {
            return Promise.resolve();
        }
        if (this.keyLoad === undefined) {
            // The load belongs to the resource: only the last attachment's close() aborts it.
            const controller = new AbortController();
            const load = this.loadKeysAtStartup(controller.signal);
            this.keyLoad = load;
            this.keyLoadController = controller;
            // A failed load stays in keyLoad, so requests can't trigger API calls; releaseKeyLoad() drops an aborted one.
            load.catch(() => {}).finally(() => {
                if (this.keyLoadController === controller) this.keyLoadController = undefined;
            });
        }
        return this.keyLoad;
    }

    /** Called by each attachment's close(): the last one aborts a pending key load and waits for it to unwind. */
    private releaseKeyLoad(): Promise<void> {
        this.keyLoadUsers--;
        const load = this.keyLoad;
        if (this.keyLoadUsers > 0 || this.keyLoadController === undefined || load === undefined) {
            return Promise.resolve();
        }
        this.keyLoadController.abort();
        // Drop it now, not when it unwinds: an attach() in between must start a fresh load, not join this one.
        this.keyLoad = undefined;
        this.keyLoadController = undefined;
        return load.then(
            () => {},
            () => {},
        );
    }

    private async loadKeysAtStartup(signal?: AbortSignal): Promise<void> {
        const delays = timing.startupRetryDelaysMs;
        let lastError: unknown;
        for (let attempt = 0; ; attempt++) {
            try {
                await this.refreshUpstreamAuth({ abortSignal: signal });
                lastError = undefined;
            } catch (err) {
                if (signal?.aborted || isAbortError(err)) throw err;
                if (!isTransient(err)) {
                    // Bad credentials, unknown engine: retrying won't help.
                    if (this.withoutResponse && this.pinned === undefined) {
                        this.fallBackToHs256(err);
                        return;
                    }
                    throw err;
                }
                lastError = err;
                console.warn(`[SpeechEngine] speech engine ${this.engineId}: fetching upstream_auth failed: ${errorMessage(err)}`);
            }
            if (this.fetched !== undefined || attempt >= delays.length) break;
            await sleep(delays[attempt], signal);
        }
        if (this.fetched === undefined) {
            const err = new Error(
                `speech engine ${this.engineId} has no upstream_auth signing keys, so incoming connections cannot be ` +
                "verified. Try again later. On-prem deployments, which send no signature, must pass disableAuth: true " +
                "and restrict access with an IP allowlist.",
            );
            (err as Error & { cause?: unknown }).cause = lastError;
            throw err;
        }
    }

    /**
     * The `attach(id, ...)` shortcut never called the API before ML-DSA-44, so a client that can't read the engine
     * (e.g. an API key without Speech Engine read access) keeps the HS256 check it had, loudly.
     */
    private fallBackToHs256(err: unknown): void {
        this.unreadableEngine = true;
        console.error(
            `[SpeechEngine] speech engine ${this.engineId}: can't read the engine to get its upstream_auth keys ` +
            `(${errorMessage(err)}), so incoming connections are verified with the deprecated HS256 header signed ` +
            "with your API key instead of the ML-DSA-44 signature. Give the API key read access to Speech Engine, or " +
            "use elevenlabs.speechEngine.get(...).attach(...).",
        );
    }

    /** Startup checks, the initial key load and the hourly refresh for `attach()`. */
    private startKeyManagement(): { ready: Promise<void>; stop: () => Promise<void> } {
        if (this.pinned !== undefined) {
            this.pinned.requireKeys(); // throws at once where ML-DSA-44 is unavailable
            if (!this.canonicalEngineId().startsWith("seng_")) {
                throw new SpeechEngineConfigError(
                    `speech engine ${this.engineId}: with pinned upstream_auth keys, pass the seng_ ID; ` +
                        "an alias can't be resolved without an API call",
                );
            }
            if (this.wsUrl() === undefined) {
                throw new SpeechEngineConfigError(
                    `speech engine ${this.engineId}: no ws_url to check the token's audience against; ` +
                    `get the engine from the API or set ${WS_URL_ENV}`,
                );
            }
            return { ready: Promise.resolve(), stop: () => Promise.resolve() };
        }
        if (this.fetched !== undefined && this.wsUrl() === undefined) {
            throw new SpeechEngineConfigError(
                `speech engine ${this.engineId}: no ws_url to check the token's audience against; set ${WS_URL_ENV}`,
            );
        }

        const controller = new AbortController(); // this attachment's lifetime
        this.keyLoadUsers++;
        const ready = untilAborted(this.ensureKeys(), controller.signal).then(() => {
            if (this.unreadableEngine) {
                clearInterval(timer); // nothing to refresh: the client can't read the engine
                return;
            }
            if (this.wsUrl() === undefined) {
                throw new SpeechEngineConfigError(
                    `speech engine ${this.engineId}: no ws_url to check the token's audience against; set ${WS_URL_ENV}`,
                );
            }
        });
        ready.catch((err) => {
            if (!controller.signal.aborted) {
                console.error(`[SpeechEngine] speech engine ${this.engineId}: ${errorMessage(err)}`);
            }
        });

        // Timer only, no refresh on an unknown kid: the API announces a new key in upstream_auth while still signing
        // with the old one, and the user rotates when they choose. A refresh on unknown kid would let anyone trigger
        // API calls.
        let inFlight: Promise<void> | undefined;
        const timer = setInterval(() => {
            if (inFlight !== undefined) return;
            inFlight = this.refreshUpstreamAuth({ abortSignal: controller.signal })
                .catch((err) => {
                    if (!controller.signal.aborted) {
                        console.warn(`[SpeechEngine] speech engine ${this.engineId}: refreshing upstream_auth failed: ${errorMessage(err)}`);
                    }
                })
                .finally(() => {
                    inFlight = undefined;
                });
        }, REFRESH_INTERVAL_MS);
        timer.unref?.();

        let stopped: Promise<void> | undefined;
        const stop = (): Promise<void> => {
            if (stopped === undefined) {
                clearInterval(timer);
                controller.abort();
                // Let this attachment's refresh, and the shared load if this was its last user, unwind first.
                stopped = Promise.allSettled([ready, inFlight ?? Promise.resolve(), this.releaseKeyLoad()]).then(
                    () => {},
                );
            }
            return stopped;
        };
        return { ready, stop };
    }

    /** @internal */
    private wireHandler(session: SpeechEngineSession, handler: SpeechEngineCallbacks): void {
        const { onInit, onTranscript, onClose, onDisconnect, onError } = handler;
        if (onInit) session.on("init", (id) => onInit.call(session, id, session));
        if (onTranscript) {
            session.on("user_transcript", (t, s) => {
                Promise.resolve(onTranscript.call(session, t, s, session)).catch((err) => {
                    if (isAbortError(err)) return;
                    const error = err instanceof Error ? err : new Error(String(err));
                    if (onError) onError.call(session, error, session);
                });
            });
        }
        if (onClose) session.on("close", () => onClose.call(session, session));
        if (onDisconnect) session.on("disconnected", () => onDisconnect.call(session, session));
        if (onError) session.on("error", (err) => onError.call(session, err, session));
    }
}

/** Network errors, timeouts, 5xx and 408/409/429 (the generated client's own retry set). */
function isTransient(err: unknown): boolean {
    if (!(err instanceof ElevenLabsError)) return true;
    const status = err.statusCode;
    return status === undefined || status >= 500 || status === 408 || status === 409 || status === 429;
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) {
            reject(new Error("aborted"));
            return;
        }
        const timer = setTimeout(() => {
            signal?.removeEventListener("abort", onAbort);
            resolve();
        }, ms);
        const onAbort = () => {
            clearTimeout(timer);
            reject(new Error("aborted"));
        };
        signal?.addEventListener("abort", onAbort, { once: true });
    });
}

/** `promise`, or a rejection as soon as `signal` aborts (the promise itself carries on). */
function untilAborted<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
    return new Promise((resolve, reject) => {
        const onAbort = () => reject(new Error("aborted"));
        if (signal.aborted) {
            onAbort();
            return;
        }
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then(
            (value) => {
                signal.removeEventListener("abort", onAbort);
                resolve(value);
            },
            (err) => {
                signal.removeEventListener("abort", onAbort);
                reject(err);
            },
        );
    });
}

/** Refuse the upgrade with a plain HTTP status. */
function reject(socket: Duplex, status: number, text: string): void {
    if (socket.writable) {
        socket.write(`HTTP/1.1 ${status} ${text}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`);
    }
    socket.destroy();
}

// ---------------------------------------------------------------------------
// JWT verification (HS256, no external dependency)
// ---------------------------------------------------------------------------

const ISSUER = "https://api.elevenlabs.io/convai/speech-engine";
const SUBJECT = "convai_speech_engine_upstream";
const LEEWAY_SECONDS = 60;
const RESIDENCY_KEY_SUFFIX = /_residency_[a-z0-9]+$/;

/**
 * Normalize an API key before hashing it into the HMAC secret.
 *
 * The API signs Speech Engine JWTs with the SHA-256 of the *base* key, so a
 * data-residency key such as `sk_..._residency_in` must have its
 * `_residency_<region>` suffix removed before it is hashed here.
 */
function normalizeApiKeyForSigning(apiKey: string): string {
    return apiKey.trim().replace(RESIDENCY_KEY_SUFFIX, "");
}

function base64UrlDecode(input: string): Buffer {
    const padded = input.replace(/-/g, "+").replace(/_/g, "/");
    return Buffer.from(padded, "base64");
}

/** @internal — exported for testing only */
export function verifySpeechEngineJwt(
    value: string,
    apiKey: string,
): Record<string, unknown> {
    let token = value.trim();
    if (token.toLowerCase().startsWith("bearer ")) {
        token = token.slice(7).trim();
    }

    const parts = token.split(".");
    if (parts.length !== 3) {
        throw new Error("Invalid JWT: expected 3 parts");
    }

    const [headerB64, payloadB64, signatureB64] = parts;

    let payload: Record<string, unknown>;
    try {
        payload = JSON.parse(base64UrlDecode(payloadB64).toString("utf-8"));
    } catch {
        throw new Error("Invalid JWT: failed to decode payload");
    }

    // SHA-256 hash of the (residency-suffix-stripped) API key, used as the HMAC secret
    const secret = createHash("sha256").update(normalizeApiKeyForSigning(apiKey), "utf-8").digest();

    const expectedSignature = createHmac("sha256", secret)
        .update(`${headerB64}.${payloadB64}`)
        .digest();

    const actualSignature = base64UrlDecode(signatureB64);

    if (!expectedSignature.equals(actualSignature)) {
        throw new Error(
            "Invalid JWT: signature mismatch — make sure the API key used by your Speech Engine server matches the one used to create the engine.",
        );
    }

    if (payload.iss !== ISSUER) {
        throw new Error(`Invalid JWT: expected issuer "${ISSUER}", got "${payload.iss}"`);
    }
    if (payload.sub !== SUBJECT) {
        throw new Error(`Invalid JWT: expected subject "${SUBJECT}", got "${payload.sub}"`);
    }

    const now = Math.floor(Date.now() / 1000);

    if (typeof payload.exp !== "number") {
        throw new Error("Invalid JWT: missing exp claim");
    }
    if (typeof payload.iat !== "number") {
        throw new Error("Invalid JWT: missing iat claim");
    }
    if (payload.exp + LEEWAY_SECONDS < now) {
        throw new Error("Invalid JWT: token has expired");
    }
    if (payload.iat - LEEWAY_SECONDS > now) {
        throw new Error("Invalid JWT: iat is in the future");
    }

    return payload;
}
