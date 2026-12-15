import {
    headerValue,
    mldsaAvailable,
    SpeechEngineConfigError,
    UpstreamAuth,
    verifySpeechEngineSignature,
} from "../../../src/wrapper/speech-engine/upstreamAuth";
import { createTestJwt, validPayload } from "./legacyJwt";
import {
    b64url,
    claims,
    ENGINE,
    ISSUER,
    Key,
    KID,
    OTHER_WORKSPACE,
    upstreamAuth,
    WORKSPACE,
    WS_URL,
} from "./upstreamAuthHelpers";

// describe.skip still runs the suite callback, whose fixtures (new Key()) throw without ML-DSA-44; skip the callback too.
const describeMlDsa = mldsaAvailable() ? describe : (name: string, _tests: () => void) => describe.skip(name, () => {});

describeMlDsa("verifySpeechEngineSignature", () => {
    const KEY = new Key();
    const verify = (
        token: string,
        auth: unknown = upstreamAuth([KEY]),
        opts: { wsUrl?: string; speechEngineId?: string } = {},
    ) => verifySpeechEngineSignature(token, auth, { wsUrl: WS_URL, speechEngineId: ENGINE, ...opts });

    it("accepts a valid token, with or without the Bearer prefix", () => {
        expect(verify(`Bearer ${KEY.sign(claims())}`).conversation_id).toBe("conv_1");
        verify(KEY.sign(claims()));
    });

    it("accepts an audience list and a second key in the set", () => {
        verify(KEY.sign(claims({ aud: ["other", WS_URL] })));
        const second = new Key("sekey_two");
        verify(second.sign(claims()), upstreamAuth([KEY, second]));
    });

    // Factories, not values: claims() reads the clock, so build them when the test runs.
    it.each<[string, () => Record<string, unknown>, string]>([
        [
            "another workspace's issuer",
            () => claims({ iss: `https://api.elevenlabs.io/v1/oidc/workspaces/${OTHER_WORKSPACE}` }),
            "issuer",
        ],
        ["the legacy issuer", () => claims({ iss: "https://api.elevenlabs.io/convai/speech-engine" }), "issuer"],
        ["a mismatched workspace_id", () => claims({ workspace_id: OTHER_WORKSPACE }), "workspace"],
        ["another engine", () => claims({ sub: "seng_other", speech_engine_id: "seng_other" }), "speech engine"],
        ["sub != speech_engine_id", () => claims({ sub: "seng_other" }), "sub and speech_engine_id"],
        ["a wrong audience", () => claims({ aud: "wss://attacker.example.com/ws" }), "audience"],
        ["no audience", () => claims({ aud: undefined }), "audience"],
        ["an expired token", () => claims({ exp: Math.floor(Date.now() / 1000) - 120 }), "expired"],
        ["iat in the future", () => claims({ iat: Math.floor(Date.now() / 1000) + 120 }), "future"],
        ["nbf in the future", () => claims({ nbf: Math.floor(Date.now() / 1000) + 120 }), "not yet valid"],
        ["no exp", () => claims({ exp: undefined }), "exp"],
        ["no iat", () => claims({ iat: undefined }), "iat"],
        ["a boolean exp", () => claims({ exp: true }), "exp"],
    ])("rejects %s", (_name, make, message) => {
        expect(() => verify(KEY.sign(make()))).toThrow(message);
    });

    it("rejects an infinite exp or nbf (JSON.parse reads 1e999 as Infinity)", () => {
        const json = JSON.stringify(claims({ exp: 0 }));
        expect(() => verify(KEY.signRaw(json.replace('"exp":0', '"exp":1e999')))).toThrow("exp");
        expect(() => verify(KEY.signRaw(json.replace('"exp":0', '"exp":-1e999')))).toThrow("exp");
        const withNbf = JSON.stringify(claims({ nbf: 0 })).replace('"nbf":0', '"nbf":-1e999');
        expect(() => verify(KEY.signRaw(withNbf))).toThrow("not yet valid");
    });

    it("accepts clock skew within the 60 s leeway", () => {
        const now = Math.floor(Date.now() / 1000);
        verify(KEY.sign(claims({ exp: now - 50, iat: now - 650 })));
        verify(KEY.sign(claims({ iat: now + 50, exp: now + 650 })));
    });

    it("checks the engine only when given", () => {
        verifySpeechEngineSignature(
            KEY.sign(claims({ sub: "seng_x", speech_engine_id: "seng_x" })),
            upstreamAuth([KEY]),
            { wsUrl: WS_URL },
        );
    });

    it("requires wsUrl", () => {
        expect(() => verify(KEY.sign(claims()), undefined, { wsUrl: "" })).toThrow(SpeechEngineConfigError);
    });

    it.each<[string, Record<string, unknown>, string]>([
        ["alg HS256", { alg: "HS256", typ: "JWT", kid: KID }, "alg"],
        ["alg none", { alg: "none", kid: KID }, "alg"],
        ["no kid", { alg: "ML-DSA-44", typ: "JWT" }, "kid"],
        ["an unknown kid", { alg: "ML-DSA-44", kid: "sekey_unknown" }, "kid"],
        ["crit", { alg: "ML-DSA-44", kid: KID, crit: ["exp"] }, "crit"],
    ])("rejects a header with %s", (_name, header, message) => {
        expect(() => verify(KEY.sign(claims(), header))).toThrow(message);
    });

    it("rejects a key outside the set, a tampered payload, and a legacy HS256 token", () => {
        expect(() => verify(new Key(KID).sign(claims()))).toThrow("signature mismatch");
        const [h, , s] = KEY.sign(claims()).split(".");
        expect(() => verify(`${h}.${b64url(JSON.stringify(claims({ aud: "x" })))}.${s}`)).toThrow("signature mismatch");
        expect(() => verify(createTestJwt(validPayload()))).toThrow("alg");
    });

    it("rejects padded or non-canonical base64url, a truncated signature and malformed tokens", () => {
        const [h, p, s] = KEY.sign(claims()).split(".");
        expect(() => verify(`${h}.${p}.${s}=`)).toThrow("base64url");
        expect(() => verify(`${h}=.${p}.${s}`)).toThrow("malformed header");
        expect(() => verify(`${h}.${p}.${s.slice(0, -4)}`)).toThrow("signature length");
        // The last character of a 2420-byte signature carries 2 unused bits; flipping them is non-canonical.
        const last = s[s.length - 1];
        const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
        const twin = alphabet[alphabet.indexOf(last) ^ 1];
        expect(() => verify(`${h}.${p}.${s.slice(0, -1)}${twin}`)).toThrow("non-canonical");
        for (const bad of ["", "a.b", "a.b.c.d", "!!.!!.!!"]) {
            expect(() => verify(bad)).toThrow();
        }
    });
});

describeMlDsa("UpstreamAuth.parse", () => {
    const KEY = new Key();

    it("parses JSON and the workspace", () => {
        const auth = UpstreamAuth.parse(JSON.stringify(upstreamAuth([KEY])))!;
        expect(auth.workspaceId).toBe(WORKSPACE);
        expect([...auth.keys.keys()]).toEqual([KID]);
    });

    it("treats empty keys or a null issuer as no keys", () => {
        expect(UpstreamAuth.parse({ issuer: null, keys: [] })).toBeUndefined();
        expect(UpstreamAuth.parse(upstreamAuth([]))).toBeUndefined();
        expect(UpstreamAuth.parse(upstreamAuth([KEY], null))).toBeUndefined();
    });

    it("skips other algorithms and use: enc; accepts a missing or null use", () => {
        const { use: _use, ...unset } = KEY.jwk();
        const keys = [
            { ...KEY.jwk(), kid: "k2", alg: "ML-DSA-65" },
            { ...KEY.jwk(), kid: "k3", use: "enc" },
            unset,
            { ...KEY.jwk(), kid: "k4", use: null },
        ];
        expect([...UpstreamAuth.parse({ issuer: ISSUER, keys })!.keys.keys()].sort()).toEqual(["k4", KID].sort());
    });

    it.each<[string, unknown]>([
        ["not JSON", "not json"],
        ["a list", []],
        ["the legacy issuer", { issuer: "https://api.elevenlabs.io/convai/speech-engine", keys: [] }],
        ["a trailing slash", { issuer: `${ISSUER}/`, keys: [] }],
        ["a short key", { issuer: ISSUER, keys: [{ ...new Key().jwk(), pub: "AAAA" }] }],
        ["a non-base64url key", { issuer: ISSUER, keys: [{ ...new Key().jwk(), pub: "not base64!" }] }],
        ["keys not a list", { issuer: ISSUER, keys: "nope" }],
    ])("rejects %s", (_name, value) => {
        expect(() => UpstreamAuth.parse(value)).toThrow();
    });
});

describe("headerValue", () => {
    const NAME = "x-elevenlabs-speech-engine-signature";

    it("finds the header case-insensitively and unwraps a one-element array", () => {
        expect(headerValue({ headers: { "X-ElevenLabs-Speech-Engine-Signature": "a" } }, NAME)).toBe("a");
        expect(headerValue({ headers: { [NAME]: ["a"] } }, NAME)).toBe("a");
        expect(headerValue({ headers: {} }, NAME)).toBeUndefined();
    });

    it("rejects the header repeated in any form", () => {
        expect(() => headerValue({ headers: { [NAME]: ["a", "b"] } }, NAME)).toThrow("repeated");
        expect(() =>
            headerValue({ headers: { [NAME]: "a", "X-ElevenLabs-Speech-Engine-Signature": "a" } }, NAME),
        ).toThrow("repeated");
        expect(() =>
            headerValue(
                { headers: { [NAME]: "a, a" }, rawHeaders: ["X-ElevenLabs-Speech-Engine-Signature", "a", NAME, "a"] },
                NAME,
            ),
        ).toThrow("repeated");
    });

    it("ignores unrelated repeated headers", () => {
        expect(
            headerValue(
                { headers: { [NAME]: "a", accept: ["x", "y"] }, rawHeaders: [NAME, "a", "Accept", "x", "Accept", "y"] },
                NAME,
            ),
        ).toBe("a");
    });
});
