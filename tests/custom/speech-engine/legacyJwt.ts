import { createHash, createHmac } from "node:crypto";

export const LEGACY_API_KEY = "test-key";
export const JWT_ISSUER = "https://api.elevenlabs.io/convai/speech-engine";
export const JWT_SUBJECT = "convai_speech_engine_upstream";

function base64UrlEncode(data: Buffer | string): string {
    return Buffer.from(data).toString("base64url");
}

/** The deprecated HS256 token, keyed with sha256(API key). */
export function createTestJwt(payload: Record<string, unknown>, apiKey: string = LEGACY_API_KEY): string {
    const headerB64 = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payloadB64 = base64UrlEncode(JSON.stringify(payload));
    const secret = createHash("sha256").update(apiKey, "utf-8").digest();
    const signature = createHmac("sha256", secret).update(`${headerB64}.${payloadB64}`).digest();
    return `${headerB64}.${payloadB64}.${base64UrlEncode(signature)}`;
}

export function validPayload(overrides?: Record<string, unknown>): Record<string, unknown> {
    const now = Math.floor(Date.now() / 1000);
    return { iss: JWT_ISSUER, sub: JWT_SUBJECT, iat: now, exp: now + 300, ...overrides };
}
