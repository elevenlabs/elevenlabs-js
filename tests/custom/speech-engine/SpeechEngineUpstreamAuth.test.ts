import http from "node:http";
import { normalizeClientOptions } from "../../../src/BaseClient";
import { ElevenLabsError } from "../../../src/errors";
import { SDK_VERSION } from "../../../src/version";
import type { SpeechEngineAttachment } from "../../../src/wrapper/speech-engine/SpeechEngineAttachment";
import { SpeechEngineClientWrapper } from "../../../src/wrapper/speech-engine/SpeechEngineClientWrapper";
import { SpeechEngineResource, timing } from "../../../src/wrapper/speech-engine/SpeechEngineResource";
import { SpeechEngineServer } from "../../../src/wrapper/speech-engine/SpeechEngineServer";
import { SpeechEngineSession } from "../../../src/wrapper/speech-engine/SpeechEngineSession";
import {
    _setMldsaAvailableForTesting,
    mldsaAvailable,
    SpeechEngineConfigError,
    UPSTREAM_AUTH_ENV,
    WS_URL_ENV,
} from "../../../src/wrapper/speech-engine/upstreamAuth";
import { createTestJwt, validPayload } from "./legacyJwt";
import {
    claims,
    connectAndInit,
    ENGINE,
    engineJson,
    FakeApi,
    getPort,
    Key,
    TEST_API_KEY,
    upgradeStatus,
    upstreamAuth,
    WS_URL,
} from "./upstreamAuthHelpers";

const SIG = "X-ElevenLabs-Speech-Engine-Signature";
const LEGACY = "X-Elevenlabs-Speech-Engine-Authorization";
// describe.skip still runs the suite callback, whose fixtures (new Key()) throw without ML-DSA-44; skip the callback too.
const describeMlDsa = mldsaAvailable() ? describe : (name: string, _tests: () => void) => describe.skip(name, () => {});
const EMPTY = { issuer: null, keys: [] };

const cleanups: Array<() => Promise<void>> = [];
let savedEnv: Record<string, string | undefined>;
let warnSpy: jest.SpyInstance;
let errorSpy: jest.SpyInstance;
const savedDelays = timing.startupRetryDelaysMs;

beforeEach(() => {
    savedEnv = {
        [UPSTREAM_AUTH_ENV]: process.env[UPSTREAM_AUTH_ENV],
        [WS_URL_ENV]: process.env[WS_URL_ENV],
        ELEVENLABS_API_KEY: process.env.ELEVENLABS_API_KEY,
    };
    delete process.env[UPSTREAM_AUTH_ENV];
    delete process.env[WS_URL_ENV];
    delete process.env.ELEVENLABS_API_KEY;
    timing.startupRetryDelaysMs = [10, 10, 10];
    warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
    errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(async () => {
    while (cleanups.length > 0) await cleanups.pop()!().catch(() => {});
    for (const [k, v] of Object.entries(savedEnv)) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
    }
    timing.startupRetryDelaysMs = savedDelays;
    _setMldsaAvailableForTesting(undefined);
    warnSpy.mockRestore();
    errorSpy.mockRestore();
});

async function listen(): Promise<{ server: http.Server; url: string }> {
    const server = http.createServer();
    cleanups.push(() => {
        server.closeAllConnections();
        return new Promise<void>((r) => server.close(() => r()));
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    return { server, url: `ws://127.0.0.1:${getPort(server)}/se` };
}

function track(attachment: SpeechEngineAttachment): SpeechEngineAttachment {
    cleanups.push(() => attachment.close());
    return attachment;
}

function startServer(options: ConstructorParameters<typeof SpeechEngineServer>[0]): {
    server: SpeechEngineServer;
    url: string;
} {
    const server = new SpeechEngineServer({ port: 0, ...options });
    server.start();
    cleanups.push(() => server.stop());
    const httpServer = (server as unknown as { httpServer: http.Server }).httpServer;
    return { server, url: `ws://127.0.0.1:${getPort(httpServer)}` };
}

async function waitListening(server: SpeechEngineServer): Promise<void> {
    const httpServer = (server as unknown as { httpServer: http.Server }).httpServer;
    if (!httpServer.listening) await new Promise<void>((r) => httpServer.once("listening", () => r()));
}

const sig = (key: Key, overrides: Record<string, unknown> = {}) => ({ [SIG]: `Bearer ${key.sign(claims(overrides))}` });

/** A FakeApi client that records the xi-api-key each request sent. */
function recordingClient(api: FakeApi): { client: SpeechEngineClientWrapper; keys: Array<string | null> } {
    const keys: Array<string | null> = [];
    const recording = ((input: RequestInfo | URL, init?: RequestInit) => {
        keys.push(new Headers(init?.headers).get("xi-api-key"));
        return api.fetch(input, init);
    }) as typeof fetch;
    return {
        client: new SpeechEngineClientWrapper(
            normalizeClientOptions({ apiKey: TEST_API_KEY, fetch: recording, maxRetries: 0 }),
        ),
        keys,
    };
}

describe("request-level apiKey override", () => {
    it("is used for key refreshes", async () => {
        const { client, keys } = recordingClient(new FakeApi([engineJson(EMPTY)]));
        const engine = await client.get(ENGINE, { apiKey: "engine-key" });
        await engine.refreshUpstreamAuth();
        expect(keys).toEqual(["engine-key", "engine-key"]);
    });

    it("is the HS256 secret", async () => {
        _setMldsaAvailableForTesting(false);
        const { client } = recordingClient(new FakeApi([engineJson(EMPTY)]));
        const engine = await client.get(ENGINE, { apiKey: "engine-key" });
        const header = (key: string) => ({ [LEGACY]: `Bearer ${createTestJwt(validPayload(), key)}` });
        expect(await engine.verifyRequest({ headers: header("engine-key") })).toBe(true);
        expect(await engine.verifyRequest({ headers: header(TEST_API_KEY) })).toBe(false);
    });
});

describeMlDsa("SpeechEngineResource with ML-DSA-44", () => {
    const KEY = new Key();

    it("verifies with the response's keys, engine ID and ws_url", async () => {
        const engine = await new FakeApi([engineJson(upstreamAuth([KEY]))]).client().get(ENGINE);
        expect(await engine.verifyRequest({ headers: { [SIG.toLowerCase()]: `Bearer ${KEY.sign(claims())}` } })).toBe(
            true,
        );
        expect(await engine.verifyRequest({ headers: { [SIG]: KEY.sign(claims()) } })).toBe(true);
        expect(await engine.verifyRequest({ headers: sig(KEY, { aud: "wss://other/ws" }) })).toBe(false);
        expect(await engine.verifyRequest({ headers: sig(KEY, { sub: "seng_x", speech_engine_id: "seng_x" }) })).toBe(
            false,
        );
        expect(await engine.verifyRequest({ headers: { [SIG]: [KEY.sign(claims()), KEY.sign(claims())] } })).toBe(
            false,
        );
        expect(warnSpy).toHaveBeenCalledWith(
            expect.stringContaining("rejected connection: Invalid JWT: audience mismatch"),
        );
    });

    it("checks the canonical seng_ ID when looked up by the agent_ alias, also after a refresh", async () => {
        const alias = `agent_${ENGINE.split("_")[1]}`;
        const engine = await new FakeApi([engineJson(upstreamAuth([KEY]))], alias).client().get(alias);
        expect(engine.engineId).toBe(alias);
        expect(await engine.verifyRequest({ headers: sig(KEY) })).toBe(true);
        expect(await engine.verifyRequest({ headers: sig(KEY, { sub: "seng_x", speech_engine_id: "seng_x" }) })).toBe(
            false,
        );
        await engine.refreshUpstreamAuth();
        expect(await engine.verifyRequest({ headers: sig(KEY) })).toBe(true);
    });

    it("rejects the header in two casings, or repeated on the wire, but not an unrelated repeated header", async () => {
        const engine = await new FakeApi([engineJson(upstreamAuth([KEY]))]).client().get(ENGINE);
        const good = KEY.sign(claims());
        expect(await engine.verifyRequest({ headers: { [SIG]: good, [SIG.toLowerCase()]: good } })).toBe(false);
        expect(
            await engine.verifyRequest({
                headers: { [SIG.toLowerCase()]: `${good}, ${good}` },
                rawHeaders: [SIG, good, SIG, good],
            }),
        ).toBe(false);
        expect(
            await engine.verifyRequest({
                headers: { [SIG.toLowerCase()]: good, accept: "a, b" },
                rawHeaders: [SIG, good, "Accept", "a", "Accept", "b"],
            }),
        ).toBe(true);
    });

    it("never accepts the legacy header, even with an API key", async () => {
        const engine = await new FakeApi([engineJson(upstreamAuth([KEY]))]).client().get(ENGINE);
        expect(await engine.verifyRequest({ headers: { [LEGACY]: `Bearer ${createTestJwt(validPayload())}` } })).toBe(
            false,
        );
    });

    it("rejects everything when the API has no keys", async () => {
        const engine = await new FakeApi([engineJson(EMPTY)]).client().get(ENGINE);
        expect(await engine.verifyRequest({ headers: sig(KEY) })).toBe(false);
        expect(await engine.verifyRequest({ headers: { [LEGACY]: createTestJwt(validPayload()) } })).toBe(false);
    });

    it("lets pinned keys win over the response", async () => {
        const pinned = new Key("sekey_pinned");
        process.env[UPSTREAM_AUTH_ENV] = JSON.stringify(upstreamAuth([pinned]));
        const engine = await new FakeApi([engineJson(upstreamAuth([KEY]))]).client().get(ENGINE);
        expect(await engine.verifyRequest({ headers: sig(pinned) })).toBe(true);
        expect(await engine.verifyRequest({ headers: sig(KEY) })).toBe(false);
    });

    it("lets the response's ws_url win over the env var", async () => {
        process.env[WS_URL_ENV] = "wss://env/ws";
        const engine = await new FakeApi([engineJson(upstreamAuth([KEY]))]).client().get(ENGINE);
        expect(await engine.verifyRequest({ headers: sig(KEY) })).toBe(true);
        expect(await engine.verifyRequest({ headers: sig(KEY, { aud: "wss://env/ws" }) })).toBe(false);
    });

    it("refresh rotates keys, keeps them on empty keys or an error, and picks up a new ws_url", async () => {
        const rotated = new Key("sekey_rotated");
        const api = new FakeApi([
            engineJson(upstreamAuth([KEY])),
            engineJson(upstreamAuth([rotated])),
            engineJson(EMPTY),
            500,
            engineJson(upstreamAuth([rotated]), "wss://new/ws"),
        ]);
        const engine = await api.client().get(ENGINE);
        await engine.refreshUpstreamAuth();
        expect(await engine.verifyRequest({ headers: sig(rotated) })).toBe(true);
        expect(await engine.verifyRequest({ headers: sig(KEY) })).toBe(false);
        await engine.refreshUpstreamAuth(); // empty keys: keep the rotated ones
        expect(await engine.verifyRequest({ headers: sig(rotated) })).toBe(true);
        await expect(engine.refreshUpstreamAuth()).rejects.toThrow(); // HTTP 500
        expect(await engine.verifyRequest({ headers: sig(rotated) })).toBe(true);
        await engine.refreshUpstreamAuth();
        expect(await engine.verifyRequest({ headers: sig(rotated, { aud: "wss://new/ws" }) })).toBe(true);
        expect(await engine.verifyRequest({ headers: sig(rotated) })).toBe(false);
    });

    it("attach() retries empty keys, then accepts the signature with init_ack ml-dsa-44 and refuses the legacy header", async () => {
        const api = new FakeApi([engineJson(EMPTY), engineJson(EMPTY), 500, engineJson(upstreamAuth([KEY]))]);
        const engine = await api.client().get(ENGINE);
        const { server, url } = await listen();
        const attachment = track(engine.attach(server, "/se", {}));
        await attachment.ready;
        expect(api.calls).toBe(4);
        expect(await connectAndInit(url, sig(KEY))).toEqual({
            type: "init_ack",
            auth_scheme: "ml-dsa-44",
            sdk_name: "elevenlabs-js",
            sdk_version: SDK_VERSION,
        });
        expect(await upgradeStatus(url, { [LEGACY]: createTestJwt(validPayload()) })).toBe(401);
    });

    it("the attach() shortcut loads keys in the background; early connections wait for them", async () => {
        const api = new FakeApi([engineJson(upstreamAuth([KEY]))]);
        const { server, url } = await listen();
        const attachment = track(api.client().attach(ENGINE, server, "/se", {}));
        const ack = connectAndInit(url, sig(KEY)); // before the keys arrive
        await attachment.ready;
        expect((await ack).auth_scheme).toBe("ml-dsa-44");
        expect(api.calls).toBe(1);
    });

    it("ready rejects after the retries, chaining the last transient error", async () => {
        const api = new FakeApi([503]);
        const { server, url } = await listen();
        const attachment = track(api.client().attach(ENGINE, server, "/se", {}));
        const err = await attachment.ready.then(
            () => undefined,
            (e: Error & { cause?: unknown }) => e,
        );
        expect(err?.message).toContain("disableAuth: true");
        expect(err?.cause).toBeInstanceOf(ElevenLabsError);
        expect((err?.cause as ElevenLabsError).statusCode).toBe(503);
        expect(api.calls).toBe(1 + 3);
        expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining("has no upstream_auth signing keys"));
        // A failed load stays failed: connections are refused without new API calls.
        expect(await upgradeStatus(url, sig(KEY))).toBe(401);
        expect(api.calls).toBe(1 + 3);
    });

    it("the attach() shortcut falls back to HS256, loudly, when the client can't read the engine", async () => {
        const api = new FakeApi([403]);
        const { server, url } = await listen();
        const attachment = track(api.client().attach(ENGINE, server, "/se", {}));
        await attachment.ready;
        expect(api.calls).toBe(1);
        expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining("can't read the engine"));
        expect((await connectAndInit(url, { [LEGACY]: createTestJwt(validPayload()) })).auth_scheme).toBe("hs256");
        expect(await upgradeStatus(url, sig(KEY))).toBe(401);
        expect(api.calls).toBe(1);
    });

    it("an engine from get() doesn't fall back when its key fetch fails with a client error", async () => {
        const api = new FakeApi([engineJson(EMPTY), 403]);
        const engine = await api.client().get(ENGINE);
        const { server, url } = await listen();
        const attachment = track(engine.attach(server, "/se", {}));
        await expect(attachment.ready).rejects.toMatchObject({ statusCode: 403 });
        expect(api.calls).toBe(2);
        expect(await upgradeStatus(url, { [LEGACY]: createTestJwt(validPayload()) })).toBe(401);
    });

    it("close() aborts and waits for an in-flight key fetch", async () => {
        const api = new FakeApi(["hang"]);
        const { server } = await listen();
        const attachment = api.client().attach(ENGINE, server, "/se", {});
        await new Promise((r) => setTimeout(r, 20));
        expect(api.calls).toBe(1);
        let settled = false;
        attachment.ready.catch(() => {}).finally(() => (settled = true));
        await attachment.close();
        await Promise.resolve();
        expect(settled).toBe(true);
        expect(errorSpy).not.toHaveBeenCalled();
    });

    /** A resource without a response whose key fetch waits for `open()`; `signals` holds each fetch's AbortSignal. */
    function gatedResource(): { engine: SpeechEngineResource; open: () => void; signals: AbortSignal[] } {
        const api = new FakeApi([engineJson(upstreamAuth([KEY]))]);
        const signals: AbortSignal[] = [];
        let open!: () => void;
        const gate = new Promise<void>((r) => (open = r));
        const gated = (async (input: RequestInfo | URL, init?: RequestInit) => {
            const signal = init?.signal;
            if (signal) signals.push(signal);
            await new Promise<void>((resolve, reject) => {
                gate.then(resolve);
                // Takes a while to unwind after an abort, like a real request.
                signal?.addEventListener("abort", () =>
                    setTimeout(() => reject(Object.assign(new Error("aborted"), { name: "AbortError" })), 50),
                );
            });
            return api.fetch(input, init);
        }) as typeof fetch;
        const options = normalizeClientOptions({ apiKey: TEST_API_KEY, fetch: gated, maxRetries: 0 });
        return { engine: new SpeechEngineResource(ENGINE, options), open, signals };
    }

    it.each([
        "first",
        "second",
    ])("closing the %s of two attachments leaves the shared key load to the other", async (which) => {
        const { engine, open, signals } = gatedResource();
        const { server, url } = await listen();
        const a = track(engine.attach(server, "/se", {}));
        const b = track(engine.attach(server, "/other", {}));
        await new Promise((r) => setTimeout(r, 20));
        expect(signals).toHaveLength(1);
        const [closed, kept] = which === "first" ? [a, b] : [b, a];
        await closed.close(); // returns at once: the load isn't this attachment's to wait for
        await expect(closed.ready).rejects.toThrow("aborted");
        expect(signals[0].aborted).toBe(false);
        open();
        await kept.ready;
        const path = kept === a ? "/se" : "/other";
        expect((await connectAndInit(url.replace("/se", path), sig(KEY))).auth_scheme).toBe("ml-dsa-44");
        expect(signals).toHaveLength(1);
    });

    it("closing the last attachment aborts the shared key load; a new attachment loads again", async () => {
        const { engine, open, signals } = gatedResource();
        const { server, url } = await listen();
        const a = engine.attach(server, "/se", {});
        const b = engine.attach(server, "/other", {});
        await new Promise((r) => setTimeout(r, 20));
        await a.close();
        expect(signals[0].aborted).toBe(false);
        await b.close();
        expect(signals[0].aborted).toBe(true);
        open();
        const c = track(engine.attach(server, "/se", {}));
        await c.ready;
        expect(signals).toHaveLength(2);
        expect((await connectAndInit(url, sig(KEY))).auth_scheme).toBe("ml-dsa-44");
    });

    it("an attach() while the aborted load is still unwinding starts a fresh load", async () => {
        const { engine, open, signals } = gatedResource();
        const { server, url } = await listen();
        const a = engine.attach(server, "/old", {});
        await new Promise((r) => setTimeout(r, 20));
        const closing = a.close(); // aborts the load, which takes 50 ms to unwind
        const c = track(engine.attach(server, "/se", {}));
        await new Promise((r) => setTimeout(r, 20));
        expect(signals).toHaveLength(2);
        expect(signals[0].aborted).toBe(true);
        expect(signals[1].aborted).toBe(false);
        open();
        await c.ready;
        await closing;
        expect((await connectAndInit(url, sig(KEY))).auth_scheme).toBe("ml-dsa-44");
    });

    it("attach() with pinned keys and no ws_url throws at once; the env var fixes it", async () => {
        process.env[UPSTREAM_AUTH_ENV] = JSON.stringify(upstreamAuth([KEY]));
        const { server, url } = await listen();
        const engine = new FakeApi([500]).client();
        expect(() => engine.attach(ENGINE, server, "/se", {})).toThrow(SpeechEngineConfigError);
        process.env[WS_URL_ENV] = WS_URL;
        track(engine.attach(ENGINE, server, "/se", {}));
        expect((await connectAndInit(url, sig(KEY))).auth_scheme).toBe("ml-dsa-44");
    });

    it("attach() with pinned keys and an agent_ alias throws at once, without an API call", async () => {
        process.env[UPSTREAM_AUTH_ENV] = JSON.stringify(upstreamAuth([KEY]));
        process.env[WS_URL_ENV] = WS_URL;
        const api = new FakeApi([500], "agent_123");
        const { server } = await listen();
        expect(() => api.client().attach("agent_123", server, "/se", {})).toThrow("pass the seng_ ID");
        expect(api.calls).toBe(0);
    });

    it("pinned keys work on an engine fetched by its agent_ alias", async () => {
        process.env[UPSTREAM_AUTH_ENV] = JSON.stringify(upstreamAuth([KEY]));
        const engine = await new FakeApi([engineJson(EMPTY)], "agent_123").client().get("agent_123");
        const { server, url } = await listen();
        track(engine.attach(server, "/se", {}));
        expect((await connectAndInit(url, sig(KEY))).auth_scheme).toBe("ml-dsa-44");
    });

    it("disableAuth skips fetching keys", async () => {
        const api = new FakeApi([engineJson(EMPTY)]);
        const { server, url } = await listen();
        track(api.client().attach(ENGINE, server, "/se", { disableAuth: true }));
        expect((await connectAndInit(url, {})).auth_scheme).toBe("none");
        expect(api.calls).toBe(0);
    });
});

describeMlDsa("SpeechEngineServer with pinned keys", () => {
    const KEY = new Key();

    it("accepts the signature and reports ml-dsa-44", async () => {
        const { server, url } = startServer({ upstreamAuth: upstreamAuth([KEY]), wsUrl: WS_URL, engineId: ENGINE });
        await waitListening(server);
        expect((await connectAndInit(url, sig(KEY))).auth_scheme).toBe("ml-dsa-44");
    });

    it("reads the env vars; the options win", async () => {
        const other = new Key("sekey_other");
        process.env[UPSTREAM_AUTH_ENV] = JSON.stringify(upstreamAuth([other]));
        process.env[WS_URL_ENV] = "wss://env/ws";
        const fromEnv = startServer({});
        await waitListening(fromEnv.server);
        expect(await upgradeStatus(fromEnv.url, sig(other, { aud: "wss://env/ws" }))).toBe("accepted");
        const fromOptions = startServer({ upstreamAuth: upstreamAuth([KEY]), wsUrl: WS_URL });
        await waitListening(fromOptions.server);
        expect(await upgradeStatus(fromOptions.url, sig(KEY))).toBe("accepted");
        expect(await upgradeStatus(fromOptions.url, sig(other, { aud: "wss://env/ws" }))).toBe(401);
    });

    it("needs wsUrl", () => {
        expect(() => new SpeechEngineServer({ port: 0, upstreamAuth: upstreamAuth([KEY]) }).start()).toThrow(
            WS_URL_ENV,
        );
    });

    it("refuses with 401: the legacy header even with an API key, wrong engine or audience, missing or repeated header", async () => {
        const { server, url } = startServer({
            upstreamAuth: upstreamAuth([KEY]),
            wsUrl: WS_URL,
            engineId: ENGINE,
            apiKey: TEST_API_KEY,
        });
        await waitListening(server);
        expect(await upgradeStatus(url, { [LEGACY]: createTestJwt(validPayload()) })).toBe(401);
        expect(await upgradeStatus(url, sig(KEY, { sub: "seng_x", speech_engine_id: "seng_x" }))).toBe(401);
        expect(await upgradeStatus(url, sig(KEY, { aud: "wss://other/ws" }))).toBe(401);
        expect(await upgradeStatus(url, {})).toBe(401);
        const good = `Bearer ${KEY.sign(claims())}`;
        expect(await upgradeStatus(url, { [SIG]: [good, good] })).toBe(401);
        expect(await upgradeStatus(url, { [SIG]: good, Accept: ["a", "b"] })).toBe("accepted");
    });

    it("API key only: deprecation warning and hs256", async () => {
        const { server, url } = startServer({ apiKey: TEST_API_KEY });
        await waitListening(server);
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("deprecated HS256"));
        expect((await connectAndInit(url, { [LEGACY]: createTestJwt(validPayload()) })).auth_scheme).toBe("hs256");
    });
});

describe("without ML-DSA-44 (Node < 24.6)", () => {
    beforeEach(() => _setMldsaAvailableForTesting(false));

    const engineBody = (): Record<string, unknown> =>
        engineJson({
            issuer: "https://api.elevenlabs.io/v1/oidc/workspaces/ws_abc",
            keys: [
                {
                    kid: "sekey_one",
                    kty: "AKP",
                    alg: "ML-DSA-44",
                    use: "sig",
                    pub: Buffer.alloc(1312).toString("base64url"),
                },
            ],
        });

    it("reports ML-DSA-44 unavailable", () => {
        expect(mldsaAvailable()).toBe(false);
    });

    it("verifyRequest falls back to HS256 with a warning", async () => {
        const engine = await new FakeApi([engineBody()]).client().get(ENGINE);
        expect(await engine.verifyRequest({ headers: { [LEGACY]: `Bearer ${createTestJwt(validPayload())}` } })).toBe(
            true,
        );
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("Node.js 24.6.0"));
        expect(await engine.verifyRequest({ headers: { [SIG]: "a.b.c" } })).toBe(false);
    });

    it("attach() falls back to HS256: hs256 in init_ack, signature-only connections refused", async () => {
        const api = new FakeApi([engineBody()]);
        const engine = await api.client().get(ENGINE);
        const { server, url } = await listen();
        track(engine.attach(server, "/se", {}));
        expect((await connectAndInit(url, { [LEGACY]: createTestJwt(validPayload()) })).auth_scheme).toBe("hs256");
        expect(await upgradeStatus(url, { [SIG]: "Bearer a.b.c" })).toBe(401);
        expect(api.calls).toBe(1);
    });

    it("pinned keys raise: attach() at once, verifyRequest whatever the request", async () => {
        process.env[UPSTREAM_AUTH_ENV] = JSON.stringify(engineBody().upstream_auth);
        process.env[WS_URL_ENV] = WS_URL;
        const engine = await new FakeApi([engineBody()]).client().get(ENGINE);
        const { server } = await listen();
        expect(() => engine.attach(server, "/se", {})).toThrow("Node.js 24.6.0");
        await expect(engine.verifyRequest({ headers: {} })).rejects.toThrow(SpeechEngineConfigError);
    });

    it("a pinned server raises on start(); the HS256 server still works", async () => {
        expect(() =>
            new SpeechEngineServer({ port: 0, upstreamAuth: engineBody().upstream_auth, wsUrl: WS_URL }).start(),
        ).toThrow("Node.js 24.6.0");
        const { server, url } = startServer({ apiKey: TEST_API_KEY });
        await waitListening(server);
        expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("Upgrade to Node.js 24.6.0"));
        expect((await connectAndInit(url, { [LEGACY]: createTestJwt(validPayload()) })).auth_scheme).toBe("hs256");
    });
});

describe("SpeechEngineSession init_ack", () => {
    function fakeWs() {
        const handlers: Record<string, (data: unknown) => void> = {};
        const sent: Array<Record<string, unknown>> = [];
        return {
            sent,
            receive: (msg: Record<string, unknown>) => handlers.message(Buffer.from(JSON.stringify(msg))),
            ws: {
                on: (event: string, h: (data: unknown) => void) => {
                    handlers[event] = h;
                },
                send: (data: string) => sent.push(JSON.parse(data)),
                close: () => {},
                readyState: 1,
            },
        };
    }

    it("is sent before onInit, only when the scheme is known", () => {
        const known = fakeWs();
        const session = new SpeechEngineSession(known.ws as any, { authScheme: "hs256" });
        let sentAtInit = -1;
        session.on("init", () => (sentAtInit = known.sent.length));
        known.receive({ type: "init", conversation_id: "c" });
        expect(known.sent).toEqual([
            { type: "init_ack", auth_scheme: "hs256", sdk_name: "elevenlabs-js", sdk_version: SDK_VERSION },
        ]);
        expect(sentAtInit).toBe(1);

        const unknown = fakeWs();
        new SpeechEngineSession(unknown.ws as any);
        unknown.receive({ type: "init", conversation_id: "c" });
        expect(unknown.sent).toEqual([]);
    });

    it("rejects an unknown scheme", () => {
        expect(() => new SpeechEngineSession(fakeWs().ws as any, { authScheme: "rsa" as any })).toThrow("authScheme");
    });
});
