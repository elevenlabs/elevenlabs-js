import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { AudioFormat, ElevenLabsClient, RealtimeEvents, TextToSpeechRealtimeEvents } from "../../../src/wrapper";
import { ElevenLabsWifError, TokenSource, WorkloadIdentityCredentials } from "../../../src/wrapper/wif";
import { AwsSource, containerRelativeUrl } from "../../../src/wrapper/wif/aws";
import * as clock from "../../../src/wrapper/wif/clock";
import { sourceMisconfigured, sourceUnavailable } from "../../../src/wrapper/wif/errors";
import {
    AzureSource,
    checkJws,
    EnvSource,
    FileSource,
    GcpSource,
    GitHubActionsSource,
} from "../../../src/wrapper/wif/sources";

const POOL = "urn:elevenlabs-xi:workload_identity_federation:pool_test";
const RESOURCE = "urn:elevenlabs-xi:api_key:key_test";
const JWS = "eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJ0ZXN0In0.c2lnbmF0dXJl";
const ENV_NAMES = [
    "ELEVENLABS_API_KEY",
    "ELEVENLABS_WIF_CONFIG",
    "ELEVENLABS_TEST_CLOCK_PATH",
    "WIF_TEST_TOKEN",
    "AWS_REGION",
    "AWS_DEFAULT_REGION",
    "AWS_ACCESS_KEY_ID",
    "AWS_SECRET_ACCESS_KEY",
    "AWS_CONTAINER_CREDENTIALS_FULL_URI",
    "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
    "AWS_WEB_IDENTITY_TOKEN_FILE",
    "AZURE_POD_IDENTITY_AUTHORITY_HOST",
    "IDENTITY_ENDPOINT",
];

function config(overrides: Record<string, unknown> = {}, source: Record<string, unknown> = { type: "gcp" }) {
    return {
        type: "elevenlabs_workload_identity_federation",
        version: 1,
        pool: POOL,
        resource: RESOURCE,
        token_source: source,
        ...overrides,
    };
}

function category(fn: () => unknown): string | undefined {
    try {
        fn();
    } catch (e) {
        if (e instanceof ElevenLabsWifError) {
            return `${e.category}: ${e.message}`;
        }
        throw e;
    }
    return undefined;
}

let saved: Record<string, string | undefined>;
let dir: string;

beforeEach(() => {
    saved = Object.fromEntries(ENV_NAMES.map((n) => [n, process.env[n]]));
    for (const n of ENV_NAMES) {
        delete process.env[n];
    }
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "wif-unit-"));
});

afterEach(() => {
    for (const [n, v] of Object.entries(saved)) {
        if (v === undefined) {
            delete process.env[n];
        } else {
            process.env[n] = v;
        }
    }
    fs.rmSync(dir, { recursive: true, force: true });
});

describe("WorkloadIdentityCredentials.fromConfig", () => {
    it("builds every source type", () => {
        const build = (source: Record<string, unknown>) =>
            WorkloadIdentityCredentials.fromConfig(config({}, source), { baseDir: dir }).tokenSource;

        expect(build({ type: "gcp" })).toEqual(new GcpSource(POOL));
        expect(build({ type: "gcp", audience: "aud" })).toEqual(new GcpSource("aud"));
        expect(build({ type: "github_actions" })).toEqual(new GitHubActionsSource(POOL));
        expect(build({ type: "azure", client_id: "cid" })).toEqual(new AzureSource(POOL, "cid"));
        expect(build({ type: "aws" })).toEqual(new AwsSource(POOL));
        expect(build({ type: "env", name: "WIF_TEST_TOKEN" })).toEqual(new EnvSource("WIF_TEST_TOKEN"));
        expect(build({ type: "file", path: "token" })).toEqual(new FileSource(path.join(dir, "token")));
        expect(build({ type: "file", path: "/abs/token" })).toEqual(new FileSource("/abs/token"));
        expect(build({ type: "file", path: "t.json", format: "json", json_field: "id_token" })).toEqual(
            new FileSource(path.join(dir, "t.json"), "id_token"),
        );
    });

    it("keeps pool, resource and scope", () => {
        const creds = WorkloadIdentityCredentials.fromConfig(config({ scope: "user_read tts" }));
        expect([creds.pool, creds.resource, creds.scope]).toEqual([POOL, RESOURCE, "user_read tts"]);
        expect(creds.toString()).not.toContain("token_source");
    });

    it.each([
        ["a non-object", [] as unknown, "the config must be a JSON object"],
        ["null", null, "the config must be a JSON object"],
        ["an unknown top-level field", config({ extra: 1 }), "unknown field config.extra"],
        ["the wrong type", config({ type: "service_account" }), "type must be elevenlabs_workload_identity_federation"],
        ["version 2", config({ version: 2 }), "version must be 1"],
        ['version "1"', config({ version: "1" }), "version must be 1"],
        ["version true", config({ version: true }), "version must be 1"],
        ["a missing pool", config({ pool: undefined }), "pool is required"],
        ["a pool without the URN prefix", config({ pool: "pool_test" }), "pool must start with"],
        [
            "a pool that is only the prefix",
            config({ pool: "urn:elevenlabs-xi:workload_identity_federation:" }),
            "pool must start with",
        ],
        ["a resource without the URN prefix", config({ resource: "sk_test" }), "resource must start with"],
        ["an empty scope", config({ scope: "" }), "scope must be a non-empty string"],
        ["a numeric pool", config({ pool: 7 }), "pool must be a non-empty string"],
        ["a missing token_source", config({ token_source: undefined }), "token_source is required"],
        [
            "an unknown source type",
            config({}, { type: "k8s" }),
            "token_source.type must be one of aws, azure, env, file, gcp, github_actions",
        ],
        [
            "an unknown source field",
            config({}, { type: "gcp", client_id: "x" }),
            "unknown field token_source.client_id",
        ],
        ["a file source without path", config({}, { type: "file" }), "token_source.path is required"],
        [
            "an unknown file format",
            config({}, { type: "file", path: "t", format: "yaml" }),
            "token_source.format must be text or json",
        ],
        [
            "a json file without json_field",
            config({}, { type: "file", path: "t", format: "json" }),
            "token_source.json_field is required",
        ],
        ["an env source without name", config({}, { type: "env" }), "token_source.name is required"],
        [
            "an empty audience",
            config({}, { type: "gcp", audience: "" }),
            "token_source.audience must be a non-empty string",
        ],
    ])("rejects %s", (_name, value, message) => {
        const result = category(() => WorkloadIdentityCredentials.fromConfig(value));
        expect(result).toContain("config_invalid: ");
        expect(result).toContain(message);
    });

    it("checks the URNs on direct construction too", () => {
        expect(
            category(() => new WorkloadIdentityCredentials({ pool: "p", resource: RESOURCE, tokenSource: () => JWS })),
        ).toContain("config_invalid");
    });
});

describe("WorkloadIdentityCredentials.fromFile and fromEnv", () => {
    it("resolves relative source paths against the config file's directory", () => {
        const file = path.join(dir, "wif.json");
        fs.writeFileSync(file, JSON.stringify(config({}, { type: "file", path: "token" })));
        const creds = WorkloadIdentityCredentials.fromFile(file);
        expect(creds.tokenSource).toEqual(new FileSource(path.join(dir, "token")));
        expect(creds.origin).toBe(`WIF config ${file}`);
    });

    it("reports a missing file and invalid JSON as config_invalid", () => {
        expect(category(() => WorkloadIdentityCredentials.fromFile(path.join(dir, "missing.json")))).toContain(
            "config_invalid: cannot read",
        );
        fs.writeFileSync(path.join(dir, "bad.json"), "{");
        expect(category(() => WorkloadIdentityCredentials.fromFile(path.join(dir, "bad.json")))).toContain(
            "is not valid JSON",
        );
    });

    it("reads ELEVENLABS_WIF_CONFIG, and nothing when it is unset", () => {
        expect(WorkloadIdentityCredentials.fromEnv()).toBeUndefined();
        process.env.ELEVENLABS_WIF_CONFIG = path.join(dir, "wif.json");
        fs.writeFileSync(process.env.ELEVENLABS_WIF_CONFIG, JSON.stringify(config()));
        expect(WorkloadIdentityCredentials.fromEnv()?.pool).toBe(POOL);
    });
});

describe("AWS container credentials", () => {
    it("appends a relative URI as a path on the ECS agent", () => {
        expect(containerRelativeUrl("/v2/credentials/abc")).toBe("http://169.254.170.2/v2/credentials/abc");
        expect(containerRelativeUrl("//other.example/x")).toBe("http://169.254.170.2//other.example/x");
    });

    it.each([
        ".attacker.example/credentials",
        "@attacker.example/x",
        ":80@attacker.example/x",
        "v2/credentials",
        "",
    ])("rejects the relative URI %j", (relative) => {
        expect(category(() => containerRelativeUrl(relative))).toContain("source_token_unavailable");
    });

    it("never sends the container token to a host a relative URI made up", async () => {
        Object.assign(process.env, {
            AWS_REGION: "us-east-1",
            AWS_CONTAINER_CREDENTIALS_RELATIVE_URI: ".attacker.example/credentials",
            AWS_CONTAINER_AUTHORIZATION_TOKEN: "container-secret",
        });
        const calls: string[] = [];
        const realFetch = globalThis.fetch;
        globalThis.fetch = (async (input: RequestInfo | URL) => {
            calls.push(String(input));
            return new Response("{}", { status: 500 });
        }) as typeof fetch;
        try {
            await expect(new AwsSource(POOL).fetch()).rejects.toMatchObject({ category: "source_token_unavailable" });
        } finally {
            globalThis.fetch = realFetch;
        }
        expect(calls).toEqual([]);
    });
});

describe("platforms the cloud sources do not cover", () => {
    /** Runs `source.fetch()` with a global fetch that records every URL and answers HTTP 500. */
    async function fetchFailure(source: TokenSource): Promise<{ error: ElevenLabsWifError; calls: string[] }> {
        const calls: string[] = [];
        const realFetch = globalThis.fetch;
        globalThis.fetch = (async (input: RequestInfo | URL) => {
            calls.push(String(input));
            return new Response("{}", { status: 500 });
        }) as typeof fetch;
        try {
            await source.fetch();
        } catch (e) {
            return { error: e as ElevenLabsWifError, calls };
        } finally {
            globalThis.fetch = realFetch;
        }
        throw new Error("expected the fetch to fail");
    }

    it("fails at once on an IRSA pod instead of signing as the node role", async () => {
        Object.assign(process.env, { AWS_REGION: "us-east-1", AWS_WEB_IDENTITY_TOKEN_FILE: "/var/run/token" });
        const { error, calls } = await fetchFailure(new AwsSource(POOL));
        expect(error.category).toBe("source_token_unavailable");
        expect(error.message).toContain("IRSA is not supported by the aws source; use a file source");
        expect(calls).toEqual([]);
    });

    it("still uses explicit credentials next to an IRSA token file", async () => {
        Object.assign(process.env, {
            AWS_REGION: "us-east-1",
            AWS_WEB_IDENTITY_TOKEN_FILE: "/var/run/token",
            AWS_ACCESS_KEY_ID: "AKIDEXAMPLE",
            AWS_SECRET_ACCESS_KEY: "secret",
        });
        const { error, calls } = await fetchFailure(new AwsSource(POOL));
        expect(error.message).not.toContain("IRSA");
        expect(calls).toEqual(["https://sts.us-east-1.amazonaws.com/"]);
    });

    it("fails at once on App Service, Functions and Container Apps", async () => {
        process.env.IDENTITY_ENDPOINT = "http://localhost:42356/msi/token";
        const { error, calls } = await fetchFailure(new AzureSource(POOL));
        expect(error.category).toBe("source_token_unavailable");
        expect(error.message).toContain("not supported by the azure source; use a callback source");
        expect(calls).toEqual([]);
    });

    it("still calls an explicitly configured IMDS host", async () => {
        Object.assign(process.env, {
            IDENTITY_ENDPOINT: "http://localhost:42356/msi/token",
            AZURE_POD_IDENTITY_AUTHORITY_HOST: "http://127.0.0.1:9",
        });
        const { calls } = await fetchFailure(new AzureSource(POOL));
        expect(calls).toHaveLength(1);
        expect(calls[0]).toMatch(/^http:\/\/127\.0\.0\.1:9\/metadata\/identity\/oauth2\/token/);
    });
});

describe("token sources", () => {
    it.each([
        ["two parts", "a.b"],
        ["an empty part", "a..c"],
        ["padding", "YQ==.YQ.YQ"],
        ["non-base64url characters", "a+b.c.d"],
        ["an impossible base64url length", "a.b.c12345"],
        ["over 16 KB", `${"a".repeat(16 * 1024)}.b.c`],
    ])("rejects a source token with %s", (_name, token) => {
        const result = category(() => checkJws("test source", token));
        expect(result).toContain("source_token_unavailable");
        expect(result).not.toContain(token);
    });

    it("trims a valid JWS", () => {
        expect(checkJws("test source", `  ${JWS}\n`)).toBe(JWS);
    });

    it("reads text and JSON files", async () => {
        fs.writeFileSync(path.join(dir, "token"), `${JWS}\n`);
        fs.writeFileSync(path.join(dir, "token.json"), JSON.stringify({ id_token: JWS }));
        expect(await new FileSource(path.join(dir, "token")).fetch()).toBe(JWS);
        expect(await new FileSource(path.join(dir, "token.json"), "id_token").fetch()).toBe(JWS);
    });

    it("rejects a directory, a missing file, a missing JSON field and an oversized file", async () => {
        const failure = async (source: TokenSource) => {
            try {
                await source.fetch();
            } catch (e) {
                return (e as ElevenLabsWifError).category;
            }
            return "ok";
        };
        fs.writeFileSync(path.join(dir, "token.json"), JSON.stringify({ other: JWS }));
        fs.writeFileSync(path.join(dir, "big"), "a".repeat(16 * 1024 + 1));
        expect(await failure(new FileSource(dir))).toBe("source_token_unavailable");
        expect(await failure(new FileSource(path.join(dir, "missing")))).toBe("source_token_unavailable");
        expect(await failure(new FileSource(path.join(dir, "token.json"), "id_token"))).toBe(
            "source_token_unavailable",
        );
        expect(await failure(new FileSource(path.join(dir, "big")))).toBe("source_token_unavailable");
        expect(await failure(new EnvSource("WIF_TEST_TOKEN"))).toBe("source_token_unavailable");
    });

    it("turns a throwing callback into source_token_unavailable without its message", async () => {
        const creds = new WorkloadIdentityCredentials({
            pool: POOL,
            resource: RESOURCE,
            tokenSource: () => {
                throw new Error(JWS);
            },
        });
        await expect(creds.tokenSource.fetch()).rejects.toThrow("callback raised Error");
    });
});

/** A transport that answers the exchange and records every request's headers. */
function recordingFetch() {
    const requests: Array<{ url: string; headers: Headers }> = [];
    const transport: typeof fetch = async (input, init) => {
        const url = String(input);
        requests.push({ url, headers: new Headers(init?.headers) });
        if (url.endsWith("/v1/oidc/token")) {
            return new Response(
                JSON.stringify({
                    access_token: "wif_access_token",
                    expires_in: 3600,
                    issued_token_type: "urn:ietf:params:oauth:token-type:access_token",
                    token_type: "Bearer",
                    scope: "",
                }),
                { status: 200 },
            );
        }
        return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
    };
    return { requests, transport };
}

function wifCredentials(): WorkloadIdentityCredentials {
    return new WorkloadIdentityCredentials({ pool: POOL, resource: RESOURCE, tokenSource: () => JWS });
}

describe("inherited names as source types", () => {
    it.each(["constructor", "toString", "__proto__", "hasOwnProperty"])("rejects token_source.type %j", (kind) => {
        const result = category(() => WorkloadIdentityCredentials.fromConfig(config({}, { type: kind })));
        expect(result).toContain("config_invalid: token_source.type must be one of");
    });
});

describe("aborting a token wait", () => {
    /** A token source that answers only when the test says so. */
    function gatedCredentials() {
        let release: (token: string) => void = () => undefined;
        let calls = 0;
        const gate = new Promise<string>((resolve) => {
            release = resolve;
        });
        const credentials = new WorkloadIdentityCredentials({
            pool: POOL,
            resource: RESOURCE,
            tokenSource: () => {
                calls += 1;
                return gate;
            },
        });
        return { credentials, release: () => release(JWS), calls: () => calls };
    }

    it("ends a request's wait on its abortSignal even if the source never answers", async () => {
        const { transport } = recordingFetch();
        const { credentials } = gatedCredentials();
        const client = new ElevenLabsClient({ baseUrl: "https://api.example.test", fetch: transport, credentials });
        const controller = new AbortController();
        const pending = client.user.get({}, { abortSignal: controller.signal, maxRetries: 0 });
        setTimeout(() => controller.abort(), 20);
        await expect(pending).rejects.toThrow("The user aborted a request");
    });

    it("ends a request's wait at its timeout", async () => {
        const { transport } = recordingFetch();
        const { credentials } = gatedCredentials();
        const client = new ElevenLabsClient({ baseUrl: "https://api.example.test", fetch: transport, credentials });
        await expect(client.user.get({}, { timeoutInSeconds: 0.05, maxRetries: 0 })).rejects.toThrow(
            "Timeout exceeded",
        );
    });

    it("does not cancel the shared refresh for the other callers", async () => {
        const { requests, transport } = recordingFetch();
        const { credentials, release, calls } = gatedCredentials();
        const client = new ElevenLabsClient({ baseUrl: "https://api.example.test", fetch: transport, credentials });
        const controller = new AbortController();
        const aborted = client.fetch("/v1/user", { signal: controller.signal });
        const waiting = client.fetch("/v1/user");
        controller.abort();
        await expect(aborted).rejects.toMatchObject({ name: "AbortError" });
        release();
        const response = await waiting;
        expect(response.status).toBe(200);
        expect(calls()).toBe(1);
        expect(requests.map((r) => r.url)).toEqual([
            "https://api.example.test/v1/oidc/token",
            "https://api.example.test/v1/user",
        ]);
        expect(requests[1]?.headers.get("authorization")).toBe("Bearer wif_access_token");
    });
});

describe("a source that never answers", () => {
    /** Hangs on its first `hangs` calls, then answers; records the signal each call got. */
    class StuckSource extends TokenSource {
        protected override readonly fetchTimeoutMs = 20;
        public readonly signals: Array<AbortSignal | undefined> = [];

        constructor(private hangs: number) {
            super();
        }

        public describe(): string {
            return "stuck source";
        }

        protected async fetchRaw(signal?: AbortSignal): Promise<string> {
            this.signals.push(signal);
            if (this.hangs > 0) {
                this.hangs -= 1;
                return new Promise<string>(() => undefined);
            }
            return JWS;
        }
    }

    it("fails the attempt at its deadline, so the retry can succeed", async () => {
        const { requests, transport } = recordingFetch();
        const source = new StuckSource(1);
        const credentials = new WorkloadIdentityCredentials({ pool: POOL, resource: RESOURCE, tokenSource: source });
        const client = new ElevenLabsClient({ baseUrl: "https://api.example.test", fetch: transport, credentials });

        const response = await client.fetch("/v1/user");

        expect(response.status).toBe(200);
        expect(source.signals).toHaveLength(2);
        expect(source.signals[0]?.aborted).toBe(true);
        expect(requests.map((r) => r.url)).toEqual([
            "https://api.example.test/v1/oidc/token",
            "https://api.example.test/v1/user",
        ]);
    });

    it("does not wedge later requests once its retries run out", async () => {
        const { transport } = recordingFetch();
        const source = new StuckSource(3);
        const credentials = new WorkloadIdentityCredentials({ pool: POOL, resource: RESOURCE, tokenSource: source });
        const client = new ElevenLabsClient({ baseUrl: "https://api.example.test", fetch: transport, credentials });

        await expect(client.fetch("/v1/user")).rejects.toMatchObject({
            category: "source_token_unavailable",
            message: expect.stringContaining("stuck source did not answer within 0.02 s"),
        });
        expect((await client.fetch("/v1/user")).status).toBe(200);
    });

    it("hands a callback the signal that aborts at its deadline", async () => {
        let received: AbortSignal | undefined;
        const credentials = new WorkloadIdentityCredentials({
            pool: POOL,
            resource: RESOURCE,
            tokenSource: (signal) => {
                received = signal;
                return JWS;
            },
        });

        expect(await credentials.tokenSource.fetch()).toBe(JWS);
        expect(received).toBeInstanceOf(AbortSignal);
        expect(received?.aborted).toBe(false);
    });
});

describe("exchange rejection", () => {
    it("never repeats a source token the exchange echoes back", async () => {
        const echoing: typeof fetch = async (_input, init) => {
            const submitted = new URLSearchParams(String(init?.body)).get("subject_token") ?? "";
            return new Response(
                JSON.stringify({ error: `bad ${submitted}`, error_description: `token ${submitted} is not trusted` }),
                { status: 400 },
            );
        };
        const logged: string[] = [];
        const log = (m: string, ...a: unknown[]) => logged.push(`${m} ${JSON.stringify(a)}`);
        const client = new ElevenLabsClient({
            baseUrl: "https://api.example.test",
            fetch: echoing,
            credentials: wifCredentials(),
            logging: { level: "debug", silent: false, logger: { debug: log, info: log, warn: log, error: log } },
        });
        let caught: ElevenLabsWifError | undefined;
        try {
            await client.user.get();
        } catch (e) {
            caught = e as ElevenLabsWifError;
        }
        expect(caught).toBeInstanceOf(ElevenLabsWifError);
        expect(caught?.category).toBe("exchange_rejected");
        expect(caught?.error).toBe("bad [redacted]");
        expect(caught?.errorDescription).toBe("token [redacted] is not trusted");
        expect(logged.join("\n")).toContain("[redacted]");
        for (const text of [caught?.message ?? "", caught?.error ?? "", caught?.errorDescription ?? "", ...logged]) {
            expect(text.includes(JWS)).toBe(false);
        }
    });
});

describe("credential precedence", () => {
    const baseUrl = "https://api.example.test";

    async function sentAuth(
        options: ConstructorParameters<typeof ElevenLabsClient>[0],
        extraEnv: Record<string, string> = {},
    ) {
        Object.assign(process.env, extraEnv);
        const { requests, transport } = recordingFetch();
        const client = new ElevenLabsClient({ baseUrl, fetch: transport, ...options });
        await client.fetch("/v1/user");
        const api = requests.filter((r) => !r.url.endsWith("/v1/oidc/token"));
        return api.map((r) => ({ key: r.headers.get("xi-api-key"), auth: r.headers.get("authorization") }));
    }

    it("rejects apiKey together with credentials", () => {
        expect(category(() => new ElevenLabsClient({ apiKey: "sk_x", credentials: wifCredentials() }))).toContain(
            "config_invalid",
        );
    });

    it("prefers ELEVENLABS_API_KEY over ELEVENLABS_WIF_CONFIG", async () => {
        fs.writeFileSync(path.join(dir, "wif.json"), JSON.stringify(config()));
        const sent = await sentAuth(
            {},
            { ELEVENLABS_API_KEY: "sk_env", ELEVENLABS_WIF_CONFIG: path.join(dir, "wif.json") },
        );
        expect(sent).toEqual([{ key: "sk_env", auth: null }]);
    });

    it("uses ELEVENLABS_WIF_CONFIG when no API key is set", async () => {
        fs.writeFileSync(path.join(dir, "token"), JWS);
        fs.writeFileSync(path.join(dir, "wif.json"), JSON.stringify(config({}, { type: "file", path: "token" })));
        const sent = await sentAuth({}, { ELEVENLABS_WIF_CONFIG: path.join(dir, "wif.json") });
        expect(sent).toEqual([{ key: null, auth: "Bearer wif_access_token" }]);
    });

    it("lets explicit credentials beat ELEVENLABS_API_KEY", async () => {
        const sent = await sentAuth({ credentials: wifCredentials() }, { ELEVENLABS_API_KEY: "sk_env" });
        expect(sent).toEqual([{ key: null, auth: "Bearer wif_access_token" }]);
    });

    it("fails a bad ELEVENLABS_WIF_CONFIG at construction", () => {
        process.env.ELEVENLABS_WIF_CONFIG = path.join(dir, "missing.json");
        expect(category(() => new ElevenLabsClient({}))).toContain("config_invalid");
    });

    it("still asks for a key when nothing is configured", () => {
        expect(() => new ElevenLabsClient({})).toThrow("Please pass in your ElevenLabs API Key");
    });

    it("never sends the WIF token to another host through client.fetch", async () => {
        const { requests, transport } = recordingFetch();
        const client = new ElevenLabsClient({ baseUrl, fetch: transport, credentials: wifCredentials() });
        await client.fetch("https://elsewhere.example.test/v1/user");
        expect(requests).toHaveLength(1);
        expect(requests[0]?.headers.get("authorization")).toBeNull();
        expect(requests[0]?.headers.get("xi-api-key")).toBeNull();
    });

    it("refuses a plain-http base URL off loopback", async () => {
        const { transport } = recordingFetch();
        const client = new ElevenLabsClient({
            baseUrl: "http://api.example.test",
            fetch: transport,
            credentials: wifCredentials(),
        });
        await expect(client.user.get()).rejects.toMatchObject({ category: "config_invalid" });
    });

    /** A client whose base URL supplier can be switched after the token is cached. */
    async function clientWithCachedToken() {
        const { requests, transport } = recordingFetch();
        let current = "https://api.example.test";
        const client = new ElevenLabsClient({
            baseUrl: () => current,
            fetch: transport,
            credentials: wifCredentials(),
        });
        await client.fetch("/v1/user");
        expect(requests.map((r) => r.url)).toEqual([
            "https://api.example.test/v1/oidc/token",
            "https://api.example.test/v1/user",
        ]);
        return { client, requests, switchTo: (url: string) => (current = url) };
    }

    it("never sends a cached token over plain http when the base URL supplier changes", async () => {
        const { client, requests, switchTo } = await clientWithCachedToken();
        switchTo("http://api.example.test");
        await expect(client.user.get()).rejects.toMatchObject({ category: "config_invalid" });
        await expect(client.fetch("/v1/user")).rejects.toMatchObject({ category: "config_invalid" });
        expect(requests).toHaveLength(2);
    });

    it("never opens a plain ws handshake with the token off loopback", async () => {
        const { client, requests, switchTo } = await clientWithCachedToken();
        switchTo("http://api.example.test");
        await expect(
            client.speechToText.realtime.connect({
                modelId: "scribe_v2_realtime",
                audioFormat: AudioFormat.PCM_16000,
                sampleRate: 16000,
            }),
        ).rejects.toMatchObject({ category: "config_invalid" });
        expect(requests).toHaveLength(2);
    });

    it("still allows plain http on loopback", async () => {
        const { client, requests, switchTo } = await clientWithCachedToken();
        switchTo("http://127.0.0.1:9");
        await client.fetch("/v1/user");
        expect(requests[2]?.url).toBe("http://127.0.0.1:9/v1/user");
        expect(requests[2]?.headers.get("authorization")).toBe("Bearer wif_access_token");
    });
});

describe("realtime auth_error under WIF", () => {
    /** A realtime endpoint on loopback that answers every handshake with `firstMessage`, then closes. */
    async function realtimeServer(firstMessage: Record<string, unknown>) {
        const { WebSocketServer } = await import("ws");
        const server = new WebSocketServer({ host: "127.0.0.1", port: 0 });
        await new Promise<void>((resolve) => server.once("listening", () => resolve()));
        server.on("connection", (socket) => {
            socket.send(JSON.stringify(firstMessage));
            socket.close();
        });
        const { port } = server.address() as { port: number };
        return { baseUrl: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.close(r)) };
    }

    async function connectUntilClosed(client: ElevenLabsClient): Promise<string[]> {
        const connection = await client.speechToText.realtime.connect({
            modelId: "scribe_v2_realtime",
            audioFormat: AudioFormat.PCM_16000,
            sampleRate: 16000,
        });
        const seen: string[] = [];
        await new Promise<void>((resolve) => {
            connection.on(RealtimeEvents.AUTH_ERROR, () => seen.push("auth_error"));
            connection.on(RealtimeEvents.ERROR, () => undefined);
            connection.on(RealtimeEvents.CLOSE, () => resolve());
        });
        return seen;
    }

    function exchanges(requests: Array<{ url: string }>): number {
        return requests.filter((r) => r.url.endsWith("/v1/oidc/token")).length;
    }

    it("drops the rejected token, so the next connect exchanges a fresh one", async () => {
        const server = await realtimeServer({ message_type: "auth_error", error: "You must be authenticated." });
        try {
            const { requests, transport } = recordingFetch();
            const client = new ElevenLabsClient({
                baseUrl: server.baseUrl,
                fetch: transport,
                credentials: wifCredentials(),
            });

            expect(await connectUntilClosed(client)).toEqual(["auth_error"]);
            expect(exchanges(requests)).toBe(1);
            await connectUntilClosed(client);
            expect(exchanges(requests)).toBe(2);
        } finally {
            await server.close();
        }
    });

    it("keeps the token when the session is not rejected", async () => {
        const server = await realtimeServer({ message_type: "session_started", session_id: "s", config: {} });
        try {
            const { requests, transport } = recordingFetch();
            const client = new ElevenLabsClient({
                baseUrl: server.baseUrl,
                fetch: transport,
                credentials: wifCredentials(),
            });

            await connectUntilClosed(client);
            await connectUntilClosed(client);
            expect(exchanges(requests)).toBe(1);
        } finally {
            await server.close();
        }
    });
});

describe("the WIF clock", () => {
    /** Fakes both clocks from here on; `set` moves them independently, in seconds. */
    function fakeClocks() {
        const t = { monotonic: 1_000, wall: 1_700_000_000 };
        const perf = jest.spyOn(performance, "now").mockImplementation(() => t.monotonic * 1000);
        const date = jest.spyOn(Date, "now").mockImplementation(() => t.wall * 1000);
        return {
            advance: (monotonic: number, wall: number) => {
                t.monotonic += monotonic;
                t.wall += wall;
            },
            restore: () => {
                perf.mockRestore();
                date.mockRestore();
            },
        };
    }

    it("takes the larger step of the two clocks, and never goes back", () => {
        const clocks = fakeClocks();
        try {
            const start = clock.now();
            clocks.advance(1, 1);
            expect(clock.now() - start).toBeCloseTo(1);
            clocks.advance(0, 600); // suspended: only the wall clock moved
            expect(clock.now() - start).toBeCloseTo(601);
            clocks.advance(1, -3600); // wall clock set back
            expect(clock.now() - start).toBeCloseTo(602);
        } finally {
            clocks.restore();
        }
    });

    it("refreshes a token after the host was suspended past its expiry", async () => {
        const clocks = fakeClocks();
        try {
            const { requests, transport } = recordingFetch();
            const client = new ElevenLabsClient({
                baseUrl: "https://api.example.test",
                fetch: transport,
                credentials: wifCredentials(),
            });
            await client.fetch("/v1/user");
            clocks.advance(0, 3600);
            await client.fetch("/v1/user");
            expect(requests.filter((r) => r.url.endsWith("/v1/oidc/token"))).toHaveLength(2);
        } finally {
            clocks.restore();
        }
    });
});

describe("source failures no retry can fix", () => {
    /** Fails its first `failures` calls with `error()`, then answers; counts its calls. */
    class FailingSource extends TokenSource {
        public calls = 0;

        constructor(
            private readonly failures: number,
            private readonly error: () => Error,
        ) {
            super();
        }

        public describe(): string {
            return "failing source";
        }

        protected async fetchRaw(): Promise<string> {
            this.calls += 1;
            if (this.calls <= this.failures) {
                throw this.error();
            }
            return JWS;
        }
    }

    function clientWith(source: TokenSource): ElevenLabsClient {
        const { transport } = recordingFetch();
        const credentials = new WorkloadIdentityCredentials({ pool: POOL, resource: RESOURCE, tokenSource: source });
        return new ElevenLabsClient({ baseUrl: "https://api.example.test", fetch: transport, credentials });
    }

    it("fails at once, calling the source a single time", async () => {
        const source = new FailingSource(Infinity, () => sourceMisconfigured("FOO is unset or empty"));
        await expect(clientWith(source).fetch("/v1/user")).rejects.toMatchObject({
            category: "source_token_unavailable",
        });
        expect(source.calls).toBe(1);
    });

    it("still retries a source failure that may pass", async () => {
        const source = new FailingSource(2, () => sourceUnavailable("file source /run/token: ENOENT"));
        expect((await clientWith(source).fetch("/v1/user")).status).toBe(200);
        expect(source.calls).toBe(3);
    });

    it("does not wait out the retries for an unset env var", async () => {
        const started = Date.now();
        await expect(clientWith(new EnvSource("WIF_TEST_TOKEN")).fetch("/v1/user")).rejects.toMatchObject({
            category: "source_token_unavailable",
        });
        expect(Date.now() - started).toBeLessThan(400);
    });
});

describe("the exchange response", () => {
    it("accepts a 200 without scope", async () => {
        const urls: string[] = [];
        const transport: typeof fetch = async (input) => {
            const url = String(input);
            urls.push(url);
            if (url.endsWith("/v1/oidc/token")) {
                return new Response(
                    JSON.stringify({
                        access_token: "wif_access_token",
                        expires_in: 3600,
                        issued_token_type: "urn:ietf:params:oauth:token-type:access_token",
                        token_type: "Bearer",
                    }),
                    { status: 200 },
                );
            }
            return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
        };
        const client = new ElevenLabsClient({
            baseUrl: "https://api.example.test",
            fetch: transport,
            credentials: wifCredentials(),
        });

        expect((await client.fetch("/v1/user")).status).toBe(200);
        expect(urls).toEqual(["https://api.example.test/v1/oidc/token", "https://api.example.test/v1/user"]);
    });
});

describe("the test clock warning", () => {
    it("goes through the client's logger, never the console", () => {
        fs.writeFileSync(path.join(dir, "clock"), "1000");
        process.env.ELEVENLABS_TEST_CLOCK_PATH = path.join(dir, "clock");
        const warned: string[] = [];
        const consoleWarn = jest.spyOn(console, "warn").mockImplementation(() => undefined);
        try {
            const ignore = () => undefined;
            new ElevenLabsClient({
                baseUrl: "https://api.example.test",
                credentials: wifCredentials(),
                logging: {
                    level: "warn",
                    silent: false,
                    logger: { debug: ignore, info: ignore, warn: (m: string) => warned.push(m), error: ignore },
                },
            });
            new ElevenLabsClient({ baseUrl: "https://api.example.test", credentials: wifCredentials() });
            expect(warned).toEqual([
                "ElevenLabs WIF test clock active: token expiry follows ELEVENLABS_TEST_CLOCK_PATH, not real time",
            ]);
            expect(consoleWarn).not.toHaveBeenCalled();
        } finally {
            consoleWarn.mockRestore();
        }
    });
});

describe("realtime text-to-speech auth error under WIF", () => {
    /** A stream-input endpoint on loopback that answers every handshake with `firstMessage`, then closes. */
    async function streamInputServer(firstMessage: Record<string, unknown>) {
        const { WebSocketServer } = await import("ws");
        const server = new WebSocketServer({ host: "127.0.0.1", port: 0 });
        await new Promise<void>((resolve) => server.once("listening", () => resolve()));
        server.on("connection", (socket) => {
            socket.send(JSON.stringify(firstMessage));
            socket.close();
        });
        const { port } = server.address() as { port: number };
        return { baseUrl: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.close(r)) };
    }

    async function connectUntilClosed(client: ElevenLabsClient): Promise<void> {
        const connection = await client.textToSpeech.realtime.connect({ voiceId: "voice" });
        await new Promise<void>((resolve) => {
            connection.on(TextToSpeechRealtimeEvents.ERROR, () => undefined);
            connection.on(TextToSpeechRealtimeEvents.CLOSE, () => resolve());
        });
    }

    function exchanges(requests: Array<{ url: string }>): number {
        return requests.filter((r) => r.url.endsWith("/v1/oidc/token")).length;
    }

    it("drops a token the server refuses, so the next connect exchanges a fresh one", async () => {
        const server = await streamInputServer({ error: "invalid_wif_token", message: "Token rejected." });
        try {
            const { requests, transport } = recordingFetch();
            const client = new ElevenLabsClient({ baseUrl: server.baseUrl, fetch: transport, credentials: wifCredentials() });

            await connectUntilClosed(client);
            expect(exchanges(requests)).toBe(1);
            await connectUntilClosed(client);
            expect(exchanges(requests)).toBe(2);
        } finally {
            await server.close();
        }
    });

    it("keeps the token after an error that is not about the credential", async () => {
        const server = await streamInputServer({ error: "input_timeout_exceeded", message: "No text received." });
        try {
            const { requests, transport } = recordingFetch();
            const client = new ElevenLabsClient({ baseUrl: server.baseUrl, fetch: transport, credentials: wifCredentials() });

            await connectUntilClosed(client);
            await connectUntilClosed(client);
            expect(exchanges(requests)).toBe(1);
        } finally {
            await server.close();
        }
    });
});
