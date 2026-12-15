import http from "node:http";
import WebSocket from "ws";
import { normalizeClientOptions } from "../../../src/BaseClient";
import { SpeechEngineResource, verifySpeechEngineJwt } from "../../../src/wrapper/speech-engine/SpeechEngineResource";
import { SpeechEngineAttachment } from "../../../src/wrapper/speech-engine/SpeechEngineAttachment";
import { _setMldsaAvailableForTesting, mldsaAvailable } from "../../../src/wrapper/speech-engine/upstreamAuth";
import { createTestJwt, JWT_ISSUER, JWT_SUBJECT, LEGACY_API_KEY as TEST_API_KEY, validPayload } from "./legacyJwt";
import { Key, upstreamAuth, WS_URL } from "./upstreamAuthHelpers";

const testOptions = normalizeClientOptions({ apiKey: TEST_API_KEY });

/** A resource as get() returns it, with keys where ML-DSA-44 is available, so attach() never fetches. */
function makeResource(options = testOptions): SpeechEngineResource {
    const response = {
        speechEngineId: "seng_test",
        speechEngine: { wsUrl: WS_URL },
        upstream_auth: mldsaAvailable() ? upstreamAuth([new Key()]) : { issuer: null, keys: [] },
    };
    return new SpeechEngineResource("seng_test", options, response as any);
}

/** Stub the resource's verification: null accepts, a string rejects with that reason. */
function stubCheck(resource: SpeechEngineResource, reason: string | null): void {
    jest.spyOn(resource as unknown as { checkRequest(): Promise<string | null> }, "checkRequest").mockResolvedValue(reason);
}

function getPort(server: http.Server): number {
    const addr = server.address();
    if (addr && typeof addr === "object") return addr.port;
    throw new Error("Server not listening");
}

async function closeWs(ws: WebSocket): Promise<void> {
    if (ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) return;
    return new Promise<void>((r) => {
        ws.on("close", () => r());
        ws.on("error", () => r());
        try { ws.close(); } catch { r(); }
    });
}

describe("SpeechEngineResource", () => {
    const cleanups: Array<() => Promise<void>> = [];

    afterEach(async () => {
        while (cleanups.length > 0) {
            await cleanups.pop()!().catch(() => {});
        }
    });

    function trackHttpServer(): http.Server {
        const server = http.createServer();
        cleanups.push(() => {
            server.closeAllConnections();
            return new Promise<void>((r) => server.close(() => r()));
        });
        return server;
    }

    function trackAttachment(a: SpeechEngineAttachment): SpeechEngineAttachment {
        cleanups.push(() => a.close().catch(() => {}));
        return a;
    }

    function trackClientWs(ws: WebSocket): WebSocket {
        cleanups.push(() => closeWs(ws));
        return ws;
    }

    // -----------------------------------------------------------------------
    // attach — routing
    // -----------------------------------------------------------------------

    it("calls onTranscript for connections on the correct path", async () => {
        const httpServer = trackHttpServer();
        await new Promise<void>((r) => httpServer.listen(0, r));
        const port = getPort(httpServer);

        const onTranscript = jest.fn();
        const resource = makeResource();
        stubCheck(resource, null);
        trackAttachment(resource.attach(httpServer, "/se", { onTranscript }));

        const ws = trackClientWs(new WebSocket(`ws://127.0.0.1:${port}/se`));
        await new Promise<void>((r, e) => { ws.on("open", r); ws.on("error", e); });

        ws.send(JSON.stringify({
            type: "user_transcript",
            user_transcript: [{ role: "user", content: "hello" }],
            event_id: 1,
        }));

        await new Promise((r) => setTimeout(r, 50));
        expect(onTranscript).toHaveBeenCalledTimes(1);
    });

    it("ignores connections on the wrong path without calling onSession", async () => {
        const httpServer = trackHttpServer();
        await new Promise<void>((r) => httpServer.listen(0, r));
        const port = getPort(httpServer);

        // Track raw sockets from upgrade requests so we can clean up
        // connections that are intentionally left open (not destroyed) by
        // the path-mismatch branch.
        const upgradeSockets: import("node:stream").Duplex[] = [];
        httpServer.on("upgrade", (_req, socket) => { upgradeSockets.push(socket); });

        const onTranscript = jest.fn();
        const resource = makeResource();
        trackAttachment(resource.attach(httpServer, "/se", { onTranscript }));

        const ws = new WebSocket(`ws://127.0.0.1:${port}/wrong`);
        ws.on("error", () => {});

        // The upgrade is silently ignored (not destroyed) so other handlers
        // like Next.js HMR can still process it. Give it a moment to confirm
        // onSession is never called.
        await new Promise((r) => setTimeout(r, 100));
        expect(onTranscript).not.toHaveBeenCalled();

        ws.terminate();
        for (const s of upgradeSockets) s.destroy();
    });

    // -----------------------------------------------------------------------
    // attach — verifyRequest
    // -----------------------------------------------------------------------

    it("rejects connections that fail verification with a 401", async () => {
        const httpServer = trackHttpServer();
        await new Promise<void>((r) => httpServer.listen(0, r));
        const port = getPort(httpServer);

        const resource = makeResource();
        stubCheck(resource, "nope");
        trackAttachment(resource.attach(httpServer, "/se", {}));

        const ws = trackClientWs(new WebSocket(`ws://127.0.0.1:${port}/se`));

        const status = await new Promise<number | undefined>((resolve) => {
            ws.on("unexpected-response", (_req, res) => resolve(res.statusCode));
            ws.on("error", () => resolve(undefined));
            ws.on("close", () => resolve(undefined));
        });
        expect(status).toBe(401);
    });

    // -----------------------------------------------------------------------
    // attach — session protocol
    // -----------------------------------------------------------------------

    it("sessions receive and respond to messages", async () => {
        const httpServer = trackHttpServer();
        await new Promise<void>((r) => httpServer.listen(0, r));
        const port = getPort(httpServer);

        const resource = makeResource();
        stubCheck(resource, null);
        trackAttachment(resource.attach(httpServer, "/se", {
            onTranscript(transcript, _signal, session) {
                const last = transcript[transcript.length - 1];
                session.sendResponse(`echo: ${last.content}`);
            },
        }));

        const ws = trackClientWs(new WebSocket(`ws://127.0.0.1:${port}/se`));
        const responsePromise = new Promise<string>((resolve) => {
            ws.on("message", (data) => resolve(data.toString()));
        });

        await new Promise<void>((r, e) => { ws.on("open", r); ws.on("error", e); });

        ws.send(JSON.stringify({
            type: "user_transcript",
            user_transcript: [{ role: "user", content: "hello" }],
            event_id: 1,
        }));

        const response = JSON.parse(await responsePromise);
        expect(response).toEqual({ type: "agent_response", content: "echo: hello", event_id: 1, is_final: false });
    });


    // -----------------------------------------------------------------------
    // attach — close
    // -----------------------------------------------------------------------

    it("close() stops the attachment without closing the HTTP server", async () => {
        const httpServer = trackHttpServer();
        await new Promise<void>((r) => httpServer.listen(0, r));

        const resource = makeResource();
        const attachment = resource.attach(httpServer, "/se", {});
        await attachment.close();

        expect(httpServer.listening).toBe(true);
    });

    // -----------------------------------------------------------------------
    // attach — disableAuth
    // -----------------------------------------------------------------------

    describe("attach — disableAuth", () => {
        let warnSpy: jest.SpyInstance;

        beforeEach(() => {
            warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
        });

        afterEach(() => {
            warnSpy.mockRestore();
        });

        it("accepts connections without an auth header when disableAuth is true", async () => {
            const httpServer = trackHttpServer();
            await new Promise<void>((r) => httpServer.listen(0, r));
            const port = getPort(httpServer);

            // No apiKey configured — normally this would reject every connection.
            const resource = new SpeechEngineResource(
                "seng_test",
                normalizeClientOptions({ apiKey: undefined }),
            );
            const verifySpy = jest.spyOn(resource as unknown as { checkRequest(): Promise<string | null> }, "checkRequest");
            trackAttachment(resource.attach(httpServer, "/se", { disableAuth: true }));

            const ws = trackClientWs(new WebSocket(`ws://127.0.0.1:${port}/se`));
            await new Promise<void>((r, e) => { ws.on("open", r); ws.on("error", e); });

            expect(verifySpy).not.toHaveBeenCalled();
        });

        it("logs a console.warn on attach when disableAuth is true", () => {
            const httpServer = trackHttpServer();
            const resource = makeResource();
            trackAttachment(resource.attach(httpServer, "/se", { disableAuth: true }));

            expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining("authentication is disabled"));
        });
    });

    // -----------------------------------------------------------------------
    // verifySpeechEngineJwt (low-level)
    // -----------------------------------------------------------------------

    describe("verifySpeechEngineJwt", () => {
        it("accepts a valid token", () => {
            const token = createTestJwt(validPayload());
            const result = verifySpeechEngineJwt(token, TEST_API_KEY);
            expect(result.iss).toBe(JWT_ISSUER);
            expect(result.sub).toBe(JWT_SUBJECT);
        });

        it("strips Bearer prefix before verifying", () => {
            const token = createTestJwt(validPayload());
            const result = verifySpeechEngineJwt(`Bearer ${token}`, TEST_API_KEY);
            expect(result.iss).toBe(JWT_ISSUER);
        });

        it("rejects a token signed with the wrong key", () => {
            const token = createTestJwt(validPayload(), "wrong-key");
            expect(() => verifySpeechEngineJwt(token, TEST_API_KEY)).toThrow("signature mismatch");
        });

        it("strips a data-residency suffix from the API key before hashing", () => {
            // The API signs with the base key; the server may be configured with the full residency key.
            const token = createTestJwt(validPayload(), "sk_abc123");
            const result = verifySpeechEngineJwt(token, "sk_abc123_residency_in");
            expect(result.iss).toBe(JWT_ISSUER);
        });

        it("rejects a residency key whose base key does not match", () => {
            const token = createTestJwt(validPayload(), "sk_other");
            expect(() => verifySpeechEngineJwt(token, "sk_abc123_residency_eu")).toThrow("signature mismatch");
        });

        it("rejects a token with wrong issuer", () => {
            const token = createTestJwt(validPayload({ iss: "https://evil.com" }));
            expect(() => verifySpeechEngineJwt(token, TEST_API_KEY)).toThrow("expected issuer");
        });

        it("rejects a token with wrong subject", () => {
            const token = createTestJwt(validPayload({ sub: "wrong_sub" }));
            expect(() => verifySpeechEngineJwt(token, TEST_API_KEY)).toThrow("expected subject");
        });

        it("rejects an expired token (beyond leeway)", () => {
            const now = Math.floor(Date.now() / 1000);
            const token = createTestJwt(validPayload({ iat: now - 600, exp: now - 120 }));
            expect(() => verifySpeechEngineJwt(token, TEST_API_KEY)).toThrow("expired");
        });

        it("accepts a token expired within the 60s leeway", () => {
            const token = createTestJwt(validPayload({ exp: Math.floor(Date.now() / 1000) - 30 }));
            const result = verifySpeechEngineJwt(token, TEST_API_KEY);
            expect(result.iss).toBe(JWT_ISSUER);
        });

        it("rejects a token with iat in the future (beyond leeway)", () => {
            const now = Math.floor(Date.now() / 1000);
            const token = createTestJwt(validPayload({ iat: now + 120, exp: now + 600 }));
            expect(() => verifySpeechEngineJwt(token, TEST_API_KEY)).toThrow("iat is in the future");
        });

        it("accepts a token with iat slightly in the future (within leeway)", () => {
            const token = createTestJwt(validPayload({ iat: Math.floor(Date.now() / 1000) + 30 }));
            const result = verifySpeechEngineJwt(token, TEST_API_KEY);
            expect(result.iss).toBe(JWT_ISSUER);
        });
    });

    // -----------------------------------------------------------------------
    // verifyRequest
    // -----------------------------------------------------------------------

    // The resource checks the HS256 header only where ML-DSA-44 is unavailable (Node < 24.6).
    describe("verifyRequest without ML-DSA-44", () => {
        let warnSpy: jest.SpyInstance;

        beforeEach(() => {
            _setMldsaAvailableForTesting(false);
            warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
        });

        afterEach(() => {
            _setMldsaAvailableForTesting(undefined);
            warnSpy.mockRestore();
        });

        it("warns once that it is checking the deprecated header", async () => {
            const resource = makeResource();
            const headers = { "x-elevenlabs-speech-engine-authorization": createTestJwt(validPayload()) };
            await resource.verifyRequest({ headers });
            await resource.verifyRequest({ headers });
            expect(warnSpy.mock.calls.filter(([m]) => String(m).includes("Node.js 24.6.0"))).toHaveLength(1);
        });

        it("returns true for a valid authorization header", async () => {
            const resource = makeResource();
            const token = createTestJwt(validPayload());
            const result = await resource.verifyRequest({
                headers: { "x-elevenlabs-speech-engine-authorization": token },
            });
            expect(result).toBe(true);
        });

        it("returns false when header is missing", async () => {
            const resource = makeResource();
            const result = await resource.verifyRequest({ headers: {} });
            expect(result).toBe(false);
        });

        it("returns false when apiKey is not configured", async () => {
            const resource = new SpeechEngineResource(
                "seng_test",
                normalizeClientOptions({ apiKey: undefined }),
            );
            const token = createTestJwt(validPayload());
            const result = await resource.verifyRequest({
                headers: { "x-elevenlabs-speech-engine-authorization": token },
            });
            expect(result).toBe(false);
        });

        it("accepts a one-element array but rejects a repeated header", async () => {
            const resource = makeResource();
            const token = createTestJwt(validPayload());
            expect(await resource.verifyRequest({ headers: { "x-elevenlabs-speech-engine-authorization": [token] } })).toBe(true);
            expect(
                await resource.verifyRequest({ headers: { "x-elevenlabs-speech-engine-authorization": [token, token] } }),
            ).toBe(false);
        });
    });

});
