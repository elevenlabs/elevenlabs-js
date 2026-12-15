import { createPublicKey, type KeyObject, verify } from "node:crypto";

export const SIGNATURE_HEADER = "x-elevenlabs-speech-engine-signature";
export const LEGACY_HEADER = "x-elevenlabs-speech-engine-authorization";
export const UPSTREAM_AUTH_ENV = "ELEVENLABS_SPEECH_ENGINE_UPSTREAM_AUTH";
export const WS_URL_ENV = "ELEVENLABS_SPEECH_ENGINE_WS_URL";

export const AUTH_SCHEME_MLDSA = "ml-dsa-44";
export const AUTH_SCHEME_HS256 = "hs256";
export const AUTH_SCHEME_NONE = "none";
export type AuthScheme = typeof AUTH_SCHEME_MLDSA | typeof AUTH_SCHEME_HS256 | typeof AUTH_SCHEME_NONE;

/** Node version that first ships ML-DSA-44 in node:crypto. */
export const MLDSA_MIN_NODE = "24.6.0";

const ALG = "ML-DSA-44";
const PUBLIC_KEY_BYTES = 1312;
const SIGNATURE_BYTES = 2420;
const LEEWAY_SECONDS = 60;
const ISSUER_WORKSPACE = /^[a-z][a-z0-9+.-]*:\/\/[^/?#]+(?:\/[^?#]*)?\/v1\/oidc\/workspaces\/([^/?#]+)$/;
const BASE64URL = /^[A-Za-z0-9_-]+$/;

/** A setup problem (not a bad request): verification can't work in this configuration. */
export class SpeechEngineConfigError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "SpeechEngineConfigError";
    }
}

/** Issuer and ML-DSA-44 public keys that ElevenLabs signs one workspace's Speech Engine connections with. */
export class UpstreamAuth {
    readonly issuer: string;
    readonly workspaceId: string;
    /** Loaded keys, or the raw key bytes where ML-DSA-44 is unavailable. */
    readonly keys: Map<string, KeyObject | Buffer>;

    constructor(issuer: string, workspaceId: string, keys: Map<string, KeyObject | Buffer>) {
        this.issuer = issuer;
        this.workspaceId = workspaceId;
        this.keys = keys;
    }

    /** Load every key now; throws SpeechEngineConfigError where ML-DSA-44 is unavailable. */
    requireKeys(): void {
        for (const [kid, key] of this.keys) {
            if (Buffer.isBuffer(key)) {
                this.keys.set(kid, loadPublicKey(key, kid));
            }
        }
    }

    /** Parse `upstream_auth` as the API returns it (object or JSON); undefined if it has no issuer or keys. */
    static parse(value: unknown): UpstreamAuth | undefined {
        const data = toPlain(value);
        if (!isObject(data)) {
            throw new Error("upstream_auth must be an object with 'issuer' and 'keys'");
        }
        const issuer = data.issuer;
        const rawKeys = data.keys ?? [];
        if (!Array.isArray(rawKeys)) {
            throw new Error("upstream_auth.keys must be a list");
        }
        if (issuer == null) {
            return undefined;
        }
        if (typeof issuer !== "string") {
            throw new Error("upstream_auth.issuer must be a string");
        }
        const match = ISSUER_WORKSPACE.exec(issuer);
        if (match === null) {
            throw new Error("upstream_auth.issuer must end with /v1/oidc/workspaces/<workspace_id>");
        }
        const keys = new Map<string, KeyObject | Buffer>();
        for (const jwk of rawKeys) {
            if (!isObject(jwk)) {
                throw new Error("upstream_auth.keys must contain objects");
            }
            // Other algorithms may be added later; this version verifies ML-DSA-44 only.
            // use is optional; a typed model may carry an unset one as null.
            if (jwk.alg !== ALG || jwk.kty !== "AKP" || (jwk.use ?? "sig") !== "sig") {
                continue;
            }
            const { kid, pub } = jwk;
            if (typeof kid !== "string" || !kid || typeof pub !== "string") {
                throw new Error("upstream_auth key needs string 'kid' and 'pub'");
            }
            let pubBytes: Buffer;
            try {
                pubBytes = base64UrlDecode(pub);
            } catch {
                throw new Error(`upstream_auth key ${kid}: 'pub' is not base64url`);
            }
            if (pubBytes.length !== PUBLIC_KEY_BYTES) {
                throw new Error(`upstream_auth key ${kid}: not an ML-DSA-44 public key`);
            }
            // No ML-DSA-44 here: keep the bytes and fail only when a signature has to be verified.
            keys.set(kid, mldsaAvailable() ? loadPublicKey(pubBytes, kid) : pubBytes);
        }
        if (keys.size === 0) {
            return undefined;
        }
        return new UpstreamAuth(issuer, match[1], keys);
    }
}

/** Pinned keys from `ELEVENLABS_SPEECH_ENGINE_UPSTREAM_AUTH`, or undefined when unset. */
export function upstreamAuthFromEnv(): UpstreamAuth | undefined {
    const raw = typeof process === "undefined" ? undefined : process.env?.[UPSTREAM_AUTH_ENV];
    if (!raw) {
        return undefined;
    }
    let parsed: UpstreamAuth | undefined;
    try {
        parsed = UpstreamAuth.parse(raw);
    } catch (err) {
        throw new SpeechEngineConfigError(`${UPSTREAM_AUTH_ENV}: ${errorMessage(err)}`);
    }
    if (parsed === undefined) {
        throw new SpeechEngineConfigError(`${UPSTREAM_AUTH_ENV} has no issuer or no ML-DSA-44 key`);
    }
    return parsed;
}

/** Resolve pinned keys: the argument, else the env var; undefined when neither is set. */
export function pinnedUpstreamAuth(value: unknown): UpstreamAuth | undefined {
    if (value == null) {
        return upstreamAuthFromEnv();
    }
    if (value instanceof UpstreamAuth) {
        return value;
    }
    let parsed: UpstreamAuth | undefined;
    try {
        parsed = UpstreamAuth.parse(value);
    } catch (err) {
        throw new SpeechEngineConfigError(`upstreamAuth: ${errorMessage(err)}`);
    }
    if (parsed === undefined) {
        throw new SpeechEngineConfigError("upstreamAuth has no issuer or no ML-DSA-44 key");
    }
    return parsed;
}

/** The engine's `ws_url`: the configured value, else `ELEVENLABS_SPEECH_ENGINE_WS_URL`. */
export function wsUrlFromEnv(): string | undefined {
    return (typeof process === "undefined" ? undefined : process.env?.[WS_URL_ENV]) || undefined;
}

/**
 * Verify an `X-ElevenLabs-Speech-Engine-Signature` value and return its claims; throws on failure.
 *
 * `wsUrl` is the engine's configured WebSocket URL, which the token's audience must match.
 */
export function verifySpeechEngineSignature(
    value: string,
    upstreamAuth: unknown,
    options: { wsUrl: string; speechEngineId?: string },
): Record<string, unknown> {
    const { wsUrl, speechEngineId } = options;
    if (typeof wsUrl !== "string" || !wsUrl) {
        throw new SpeechEngineConfigError(
            "wsUrl is required: the token's audience must match the engine's WebSocket URL",
        );
    }
    const auth = upstreamAuth instanceof UpstreamAuth ? upstreamAuth : pinnedUpstreamAuth(upstreamAuth);
    if (auth === undefined) {
        throw new SpeechEngineConfigError("no upstream_auth keys to verify with");
    }
    auth.requireKeys();

    let token = value.trim();
    if (token.slice(0, 7).toLowerCase() === "bearer ") {
        token = token.slice(7).trim();
    }
    const parts = token.split(".");
    if (parts.length !== 3) {
        throw new Error("Invalid JWT: expected 3 parts");
    }
    const [headerB64, payloadB64, signatureB64] = parts;

    const header = decodeJson(headerB64, "header");
    if (header.alg !== ALG) {
        throw new Error(`Invalid JWT: expected alg ${ALG}`);
    }
    if ("crit" in header) {
        throw new Error("Invalid JWT: unsupported crit header");
    }
    const kid = header.kid;
    const key = typeof kid === "string" ? auth.keys.get(kid) : undefined;
    if (key === undefined) {
        throw new Error("Invalid JWT: unknown kid");
    }

    const signature = base64UrlDecode(signatureB64);
    if (signature.length !== SIGNATURE_BYTES) {
        throw new Error("Invalid JWT: bad signature length");
    }
    if (!verify(null, Buffer.from(`${headerB64}.${payloadB64}`, "ascii"), key as KeyObject, signature)) {
        throw new Error("Invalid JWT: signature mismatch");
    }

    const claims = decodeJson(payloadB64, "payload");
    if (claims.iss !== auth.issuer) {
        throw new Error("Invalid JWT: issuer mismatch");
    }
    if (claims.workspace_id !== auth.workspaceId) {
        throw new Error("Invalid JWT: workspace mismatch");
    }
    const sub = claims.sub;
    if (typeof sub !== "string" || claims.speech_engine_id !== sub) {
        throw new Error("Invalid JWT: sub and speech_engine_id must match");
    }
    if (speechEngineId !== undefined && sub !== speechEngineId) {
        throw new Error("Invalid JWT: speech engine mismatch");
    }
    const aud = claims.aud;
    if (!(aud === wsUrl || (Array.isArray(aud) && aud.includes(wsUrl)))) {
        throw new Error("Invalid JWT: audience mismatch");
    }

    const now = Date.now() / 1000;
    const { exp, iat, nbf } = claims;
    if (!isFiniteNumber(exp)) {
        throw new Error("Invalid JWT: missing exp claim");
    }
    if (!isFiniteNumber(iat)) {
        throw new Error("Invalid JWT: missing iat claim");
    }
    if (exp + LEEWAY_SECONDS < now) {
        throw new Error("Invalid JWT: token has expired");
    }
    if (iat - LEEWAY_SECONDS > now) {
        throw new Error("Invalid JWT: iat is in the future");
    }
    if (nbf !== undefined && (!isFiniteNumber(nbf) || nbf - LEEWAY_SECONDS > now)) {
        throw new Error("Invalid JWT: not yet valid");
    }
    return claims;
}

/** Headers as Node, Express or a plain object carry them. */
export interface HeaderSource {
    headers: Record<string, string | string[] | undefined>;
    /** Node's raw header list; repeated headers are visible only here (Node joins them with ", "). */
    rawHeaders?: string[];
}

/** One header's value, case-insensitively; throws if it is repeated. */
export function headerValue(req: HeaderSource, name: string): string | undefined {
    if (Array.isArray(req.rawHeaders)) {
        let count = 0;
        for (let i = 0; i < req.rawHeaders.length; i += 2) {
            if (req.rawHeaders[i].toLowerCase() === name) count++;
        }
        if (count > 1) {
            throw new Error(`repeated ${name} header`);
        }
    }
    // A plain object can hold several casings of one name.
    const keys = Object.keys(req.headers).filter((k) => k.toLowerCase() === name);
    if (keys.length > 1) {
        throw new Error(`repeated ${name} header`);
    }
    let raw: unknown = keys.length === 1 ? req.headers[keys[0]] : undefined;
    if (Array.isArray(raw)) {
        if (raw.length > 1) {
            throw new Error(`repeated ${name} header`);
        }
        raw = raw[0];
    }
    if (raw != null && typeof raw !== "string") {
        throw new Error(`${name} header is not a string`);
    }
    return raw || undefined;
}

let mldsaAvailableCache: boolean | undefined;

/** Whether this Node can verify ML-DSA-44 (24.6+); probed once per process. */
export function mldsaAvailable(): boolean {
    if (mldsaAvailableCache === undefined) {
        try {
            importKey(Buffer.alloc(PUBLIC_KEY_BYTES));
            mldsaAvailableCache = true;
        } catch {
            mldsaAvailableCache = false;
        }
    }
    return mldsaAvailableCache;
}

/** @internal Tests only: force the probe's answer, or reset it with undefined. */
export function _setMldsaAvailableForTesting(value: boolean | undefined): void {
    mldsaAvailableCache = value;
}

function importKey(pubBytes: Buffer): KeyObject {
    // @types/node doesn't type AKP JWKs yet.
    return createPublicKey({
        key: { kty: "AKP", alg: ALG, pub: pubBytes.toString("base64url") },
        format: "jwk",
    } as any);
}

function loadPublicKey(pubBytes: Buffer, kid: string): KeyObject {
    if (!mldsaAvailable()) {
        throw new SpeechEngineConfigError(
            `Speech Engine signature verification needs ML-DSA-44: Node.js ${MLDSA_MIN_NODE} or later (running ${process.version})`,
        );
    }
    try {
        return importKey(pubBytes);
    } catch {
        throw new Error(`upstream_auth key ${kid}: invalid ML-DSA-44 public key`);
    }
}

function toPlain(value: unknown): unknown {
    if (typeof value === "string") {
        try {
            return JSON.parse(value);
        } catch {
            throw new Error("upstream_auth is not valid JSON");
        }
    }
    return value;
}

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
    // JSON.parse turns 1e999 into Infinity; an infinite exp would never expire.
    return typeof value === "number" && Number.isFinite(value);
}

function decodeJson(segment: string, what: string): Record<string, unknown> {
    let decoded: unknown;
    try {
        decoded = JSON.parse(base64UrlDecode(segment).toString("utf-8"));
    } catch {
        throw new Error(`Invalid JWT: malformed ${what}`);
    }
    if (!isObject(decoded)) {
        throw new Error(`Invalid JWT: ${what} is not an object`);
    }
    return decoded;
}

/** Strict unpadded base64url, as xi encodes it. */
function base64UrlDecode(data: string): Buffer {
    if (!data || !BASE64URL.test(data) || data.length % 4 === 1) {
        throw new Error("Invalid JWT: bad base64url");
    }
    const decoded = Buffer.from(data, "base64url");
    if (decoded.toString("base64url") !== data) {
        throw new Error("Invalid JWT: non-canonical base64url");
    }
    return decoded;
}

export function errorMessage(err: unknown): string {
    return err instanceof Error ? err.message : String(err);
}
