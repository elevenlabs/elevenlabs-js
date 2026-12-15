import { createServer, type Server as HttpServer } from "node:http";
import type { Duplex } from "node:stream";
import WebSocket from "ws";
import { isAbortError, type SpeechEngineCallbacks } from "./types";
import { SpeechEngineSession } from "./SpeechEngineSession";
import { verifySpeechEngineJwt } from "./SpeechEngineResource";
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
    UPSTREAM_AUTH_ENV,
    verifySpeechEngineSignature,
    WS_URL_ENV,
    wsUrlFromEnv,
} from "./upstreamAuth";

export interface SpeechEngineServerOptions extends SpeechEngineCallbacks {
    /**
     * Port to listen on. Defaults to 3001.
     */
    port?: number;

    /**
     * The engine's `upstream_auth` (issuer and ML-DSA-44 keys) to pin, as
     * `elevenlabs.speechEngine.get()` returns it. Defaults to the
     * `ELEVENLABS_SPEECH_ENGINE_UPSTREAM_AUTH` environment variable.
     * Prefer `engine.attach()`, which fetches and refreshes the keys.
     */
    upstreamAuth?: unknown;

    /**
     * The engine's `speechEngine.wsUrl`; tokens must carry it as their
     * audience. Required with pinned keys (or set
     * `ELEVENLABS_SPEECH_ENGINE_WS_URL`).
     */
    wsUrl?: string;

    /**
     * Deprecated: verifies the HS256 header with this API key when no keys
     * are pinned. Defaults to the `ELEVENLABS_API_KEY` environment variable.
     */
    apiKey?: string;

    /**
     * The `seng_` ID of the speech engine this server handles connections for.
     * If set, only tokens for this engine are accepted.
     */
    engineId?: string;
}

/**
 * Standalone WebSocket server that produces `SpeechEngineSession` instances for
 * each incoming connection from the ElevenLabs Speech Engine API.
 *
 * Every incoming connection must carry an `X-ElevenLabs-Speech-Engine-Signature`
 * ML-DSA-44 JWT that verifies against `upstreamAuth` (or
 * `ELEVENLABS_SPEECH_ENGINE_UPSTREAM_AUTH`), with the engine's `wsUrl` as its
 * audience. With only an API key, the deprecated HS256 header is checked instead.
 *
 * For integration with an existing HTTP server (e.g. Express, Next.js), use
 * `engine.attach()` instead.
 */
export class SpeechEngineServer {
    private wss: WebSocket.Server | null = null;
    private httpServer: HttpServer | null = null;
    private options: SpeechEngineServerOptions;
    private authScheme: AuthScheme | undefined;

    constructor(options: SpeechEngineServerOptions) {
        this.options = options;
    }

    /**
     * Create a `SpeechEngineSession` from an existing WebSocket. Use this
     * when you manage your own WebSocket server and want to wrap individual
     * connections.
     */
    handleConnection(ws: WebSocket): SpeechEngineSession {
        const session = new SpeechEngineSession(ws, { debug: this.options.debug, authScheme: this.authScheme });
        this.wireHandler(session);
        return session;
    }

    /**
     * Start the standalone WebSocket server on the configured port.
     */
    start(): void {
        if (this.wss) {
            throw new Error("Server is already started");
        }

        const debug = this.options.debug ?? false;
        const log = debug ? (...args: unknown[]) => console.log("[SpeechEngine]", ...args) : () => {};

        const verify = this.resolveAuth();

        const httpServer = createServer();
        const wss = new WebSocket.Server({ noServer: true });

        httpServer.on("upgrade", (req, socket: Duplex, head) => {
            if (verify) {
                try {
                    verify(req);
                } catch (err) {
                    log(`rejected connection — ${errorMessage(err)}`);
                    if (socket.writable) {
                        socket.write("HTTP/1.1 401 Unauthorized\r\nConnection: close\r\nContent-Length: 0\r\n\r\n");
                    }
                    socket.destroy();
                    return;
                }

                log("verified connection, upgrading to WebSocket");
            } else {
                log("auth disabled, upgrading connection without verification");
            }

            wss.handleUpgrade(req, socket, head, (ws) => {
                wss.emit("connection", ws);
            });
        });

        wss.on("connection", (ws: WebSocket) => {
            this.handleConnection(ws);
        });

        httpServer.listen(this.options.port ?? 3001);

        this.wss = wss;
        this.httpServer = httpServer;
    }

    /** Pick the verifier: disabled, then pinned keys (option, env), then the legacy API key. */
    private resolveAuth(): ((req: HeaderSource) => void) | null {
        if (this.options.disableAuth) {
            this.authScheme = AUTH_SCHEME_NONE;
            console.warn(
                "[SpeechEngine] authentication is disabled — incoming connections will NOT be verified. " +
                "Make sure the server is protected by an IP allowlist restricting traffic to ElevenLabs.",
            );
            return null;
        }
        const auth = pinnedUpstreamAuth(this.options.upstreamAuth);
        if (auth !== undefined) {
            auth.requireKeys();
            const wsUrl = this.options.wsUrl || wsUrlFromEnv();
            if (!wsUrl) {
                throw new Error(
                    "SpeechEngine.Server with pinned upstreamAuth keys needs the engine's WebSocket URL: pass " +
                    `{ wsUrl } or set ${WS_URL_ENV} to its speechEngine.wsUrl, exactly as configured.`,
                );
            }
            this.authScheme = AUTH_SCHEME_MLDSA;
            const speechEngineId = this.options.engineId;
            return (req) => {
                const value = headerValue(req, SIGNATURE_HEADER);
                if (!value) {
                    throw new Error("missing X-ElevenLabs-Speech-Engine-Signature header");
                }
                verifySpeechEngineSignature(value, auth, { wsUrl, speechEngineId });
            };
        }

        const apiKey = this.options.apiKey ?? process.env.ELEVENLABS_API_KEY;
        if (!apiKey) {
            throw new Error(
                "SpeechEngine.Server needs the engine's upstream_auth keys to verify incoming connections. " +
                "Use engine.attach() on the engine from elevenlabs.speechEngine.get(...), or pass { upstreamAuth } / " +
                `set ${UPSTREAM_AUTH_ENV}. To run without authentication (on-prem), pass { disableAuth: true } — ` +
                "but only behind an IP allowlist.",
            );
        }
        const advice = mldsaAvailable()
            ? "Use engine.attach() on the engine from elevenlabs.speechEngine.get(...), or pass { upstreamAuth, wsUrl } " +
              `or set ${UPSTREAM_AUTH_ENV} and ${WS_URL_ENV}.`
            : `Upgrade to Node.js ${MLDSA_MIN_NODE} or later to verify the ML-DSA-44 signature instead.`;
        console.warn(`[SpeechEngine] SpeechEngine.Server is verifying the deprecated HS256 header signed with your API key. ${advice}`);
        this.authScheme = AUTH_SCHEME_HS256;
        return (req) => {
            const value = headerValue(req, LEGACY_HEADER);
            if (!value) {
                throw new Error("missing X-Elevenlabs-Speech-Engine-Authorization header");
            }
            verifySpeechEngineJwt(value, apiKey);
        };
    }

    private wireHandler(session: SpeechEngineSession): void {
        const { onInit, onTranscript, onClose, onDisconnect, onError } = this.options;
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

    /**
     * Stop the WebSocket server and close all active connections.
     */
    stop(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (!this.wss) {
                resolve();
                return;
            }

            this.wss.close((wssErr) => {
                this.wss = null;
                if (this.httpServer) {
                    this.httpServer.close((httpErr) => {
                        this.httpServer = null;
                        if (wssErr || httpErr) reject(wssErr || httpErr);
                        else resolve();
                    });
                } else {
                    if (wssErr) reject(wssErr);
                    else resolve();
                }
            });
        });
    }
}
