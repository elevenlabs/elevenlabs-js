import { generateKeyPairSync, type KeyObject, randomUUID, sign } from "node:crypto";
import type http from "node:http";
import WebSocket from "ws";
import { normalizeClientOptions } from "../../../src/BaseClient";
import { SpeechEngineClientWrapper } from "../../../src/wrapper/speech-engine/SpeechEngineClientWrapper";
import RESPONSE_FIXTURE from "./speechEngineResponse.json";

export const WORKSPACE = "ws_abc";
export const OTHER_WORKSPACE = "ws_other";
export const ISSUER = `https://api.elevenlabs.io/v1/oidc/workspaces/${WORKSPACE}`;
export const ENGINE = "seng_123";
export const WS_URL = "wss://example.com/ws";
export const KID = "sekey_one";
export const TEST_API_KEY = "test-key";

export function b64url(data: Buffer | string): string {
    return Buffer.from(data).toString("base64url");
}

/** An ML-DSA-44 key pair that signs tokens the way xi does (compact JSON, unpadded base64url). */
export class Key {
    readonly kid: string;
    private readonly privateKey: KeyObject;
    private readonly publicKey: KeyObject;

    constructor(kid: string = KID) {
        this.kid = kid;
        const pair = generateKeyPairSync("ml-dsa-44" as any) as { publicKey: KeyObject; privateKey: KeyObject };
        this.privateKey = pair.privateKey;
        this.publicKey = pair.publicKey;
    }

    jwk(): Record<string, unknown> {
        const pub = (this.publicKey.export({ format: "jwk" }) as { pub: string }).pub;
        return { kid: this.kid, kty: "AKP", alg: "ML-DSA-44", use: "sig", pub };
    }

    sign(claims: Record<string, unknown>, header?: Record<string, unknown>): string {
        return this.signRaw(JSON.stringify(claims), header);
    }

    /** Sign a payload given as JSON text (for values JSON.stringify can't write, such as 1e999). */
    signRaw(payloadJson: string, header?: Record<string, unknown>): string {
        const h = header ?? { alg: "ML-DSA-44", typ: "JWT", kid: this.kid };
        const input = `${b64url(JSON.stringify(h))}.${b64url(payloadJson)}`;
        return `${input}.${b64url(sign(null, Buffer.from(input, "ascii"), this.privateKey))}`;
    }
}

/** Claims as xi sends them; overrides with `undefined` drop a claim. Build when the test runs. */
export function claims(overrides: Record<string, unknown> = {}): Record<string, unknown> {
    const now = Math.floor(Date.now() / 1000);
    const base: Record<string, unknown> = {
        iss: ISSUER,
        sub: ENGINE,
        aud: WS_URL,
        jti: randomUUID(),
        agent_id: "agent_123",
        speech_engine_id: ENGINE,
        conversation_id: "conv_1",
        workspace_id: WORKSPACE,
        iat: now,
        exp: now + 600,
        ...overrides,
    };
    return Object.fromEntries(Object.entries(base).filter(([, v]) => v !== undefined));
}

export function upstreamAuth(keys: Key[], issuer: string | null = ISSUER): Record<string, unknown> {
    return { issuer, keys: keys.map((k) => k.jwk()) };
}

/** A complete GET /v1/speech-engine/{id} body (from the wire tests) with the given keys and ws_url. */
export function engineJson(
    auth: Record<string, unknown>,
    wsUrl: string = WS_URL,
    id: string = ENGINE,
): Record<string, unknown> {
    return { ...RESPONSE_FIXTURE, speech_engine_id: id, speech_engine: { ws_url: wsUrl }, upstream_auth: auth };
}

/** Serves GET /v1/speech-engine/{id} from a queue of bodies (a number is an error status); the last one repeats. */
export class FakeApi {
    calls = 0;
    readonly lookupId: string;
    private readonly bodies: Array<Record<string, unknown> | number | "hang">;

    constructor(bodies: Array<Record<string, unknown> | number | "hang">, lookupId: string = ENGINE) {
        this.bodies = bodies;
        this.lookupId = lookupId;
    }

    readonly fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
        expect(url.pathname).toBe(`/v1/speech-engine/${this.lookupId}`);
        this.calls++;
        const body = this.bodies.length > 1 ? this.bodies.shift()! : this.bodies[0];
        if (body === "hang") {
            // Hangs until aborted, then takes a while to unwind, like a real request's cleanup.
            return new Promise<Response>((_resolve, reject) => {
                init?.signal?.addEventListener("abort", () =>
                    setTimeout(() => reject(Object.assign(new Error("aborted"), { name: "AbortError" })), 100),
                );
            });
        }
        if (typeof body === "number") {
            return new Response(JSON.stringify({ detail: "error" }), {
                status: body,
                headers: { "content-type": "application/json" },
            });
        }
        return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
    };

    client(maxRetries = 0): SpeechEngineClientWrapper {
        return new SpeechEngineClientWrapper(
            normalizeClientOptions({ apiKey: TEST_API_KEY, fetch: this.fetch as typeof fetch, maxRetries }),
        );
    }
}

export function getPort(server: http.Server): number {
    const addr = server.address();
    if (addr && typeof addr === "object") return addr.port;
    throw new Error("Server not listening");
}

/** Connect, send init, return the first message (init_ack, or the first reply). Rejects on a refused upgrade. */
export function connectAndInit(
    url: string,
    headers: Record<string, string | string[]>,
): Promise<Record<string, unknown>> {
    return new Promise((resolve, reject) => {
        const ws = new WebSocket(url, { headers: headers as Record<string, string> });
        const timer = setTimeout(() => {
            ws.terminate();
            reject(new Error("timeout"));
        }, 3000);
        ws.on("unexpected-response", (_req, res) => {
            clearTimeout(timer);
            reject(new Error(`status ${res.statusCode}`));
        });
        ws.on("error", (err) => {
            clearTimeout(timer);
            reject(err);
        });
        ws.on("open", () => ws.send(JSON.stringify({ type: "init", conversation_id: "conv_1" })));
        ws.on("message", (data) => {
            clearTimeout(timer);
            resolve(JSON.parse(data.toString()));
            ws.close();
        });
    });
}

/** The HTTP status a refused upgrade got. */
export async function upgradeStatus(
    url: string,
    headers: Record<string, string | string[]>,
): Promise<number | "accepted"> {
    try {
        await connectAndInit(url, headers);
        return "accepted";
    } catch (err) {
        const m = /status (\d+)/.exec(String(err));
        if (m) return Number(m[1]);
        throw err;
    }
}
