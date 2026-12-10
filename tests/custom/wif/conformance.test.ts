/**
 * Runs the shared WIF conformance scenarios against the real SDK.
 *
 * Needs the conformance repo: WIF_CONFORMANCE_DIR (default: a wif-conformance checkout next to this repo or
 * its parent) with Go installed, or WIF_CONFORMANCE_URL pointing at a running fake server plus
 * WIF_CONFORMANCE_DIR for the scenarios. Skipped when neither is available.
 */

import { afterAll, beforeAll, describe, expect, it, jest } from "@jest/globals";
import { type ChildProcess, spawn, spawnSync } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import * as readline from "readline";
import { ParseError } from "../../../src/core/schemas/builders/schema-utils/ParseError";
import { ElevenLabsError } from "../../../src/errors";
import { AudioFormat, ElevenLabsClient, RealtimeEvents } from "../../../src/wrapper";
import { ElevenLabsWifError, WorkloadIdentityCredentials } from "../../../src/wrapper/wif";

const REPO_ROOT = path.resolve(__dirname, "../../..");
const CLOCK_START = 1000;

const ENV_TO_CLEAR = [
    "ELEVENLABS_API_KEY",
    "ELEVENLABS_WIF_CONFIG",
    "ELEVENLABS_TEST_CLOCK_PATH",
    "ACTIONS_ID_TOKEN_REQUEST_URL",
    "ACTIONS_ID_TOKEN_REQUEST_TOKEN",
    "GCE_METADATA_HOST",
    "AZURE_POD_IDENTITY_AUTHORITY_HOST",
    "AWS_REGION",
    "AWS_DEFAULT_REGION",
    "AWS_ACCESS_KEY_ID",
    "AWS_SECRET_ACCESS_KEY",
    "AWS_SESSION_TOKEN",
    "AWS_ENDPOINT_URL_STS",
    "AWS_EC2_METADATA_SERVICE_ENDPOINT",
    "AWS_CONTAINER_CREDENTIALS_FULL_URI",
    "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
];

interface Step {
    call?: string;
    websocket?: string;
    advance_clock?: number;
    parallel?: number;
    expect?: string | number;
}

interface Scenario {
    id: string;
    pool: string;
    resource: string;
    scope?: string;
    source: { type: string; audience?: string };
    driver?: {
        steps?: Step[];
        env?: Record<string, string>;
        client?: string;
        api_key?: string;
        env_config?: boolean;
    };
    [key: string]: unknown;
}

type Outcome = string | number;

function conformanceDir(): string {
    if (process.env.WIF_CONFORMANCE_DIR) {
        return process.env.WIF_CONFORMANCE_DIR;
    }
    for (const parent of [path.dirname(REPO_ROOT), path.dirname(path.dirname(REPO_ROOT))]) {
        if (fs.existsSync(path.join(parent, "wif-conformance", "go.mod"))) {
            return path.join(parent, "wif-conformance");
        }
    }
    return path.join(path.dirname(REPO_ROOT), "wif-conformance");
}

const CONFORMANCE_DIR = conformanceDir();
const SCENARIO_DIR = path.join(CONFORMANCE_DIR, "scenarios");
const SCENARIOS: Scenario[] = fs.existsSync(SCENARIO_DIR)
    ? fs
          .readdirSync(SCENARIO_DIR)
          .filter((f) => f.endsWith(".json"))
          .sort()
          .map((f) => JSON.parse(fs.readFileSync(path.join(SCENARIO_DIR, f), "utf-8")) as Scenario)
    : [];
const HAVE_GO = spawnSync("go", ["version"]).status === 0;
const RUNNABLE = SCENARIOS.length > 0 && (process.env.WIF_CONFORMANCE_URL !== undefined || HAVE_GO);

const suite = RUNNABLE ? describe : describe.skip;

suite("WIF conformance", () => {
    let serverUrl: string;
    let server: ChildProcess | undefined;
    let binDir: string | undefined;

    beforeAll(async () => {
        if (process.env.WIF_CONFORMANCE_URL) {
            serverUrl = process.env.WIF_CONFORMANCE_URL;
            return;
        }
        // Build, then run the binary itself: killing `go run` would leave the server it spawned running.
        binDir = fs.mkdtempSync(path.join(os.tmpdir(), "wif-fake-server-"));
        const binary = path.join(binDir, "wif-fake-server");
        const build = spawnSync("go", ["build", "-o", binary, "./cmd/wif-fake-server"], { cwd: CONFORMANCE_DIR });
        if (build.status !== 0) {
            throw new Error(`building the fake server failed: ${build.stderr.toString()}`);
        }
        const child = spawn(binary, [], { stdio: ["ignore", "pipe", "inherit"] });
        server = child;
        const firstLine = await new Promise<string>((resolve, reject) => {
            readline.createInterface({ input: child.stdout }).once("line", resolve);
            child.once("exit", (code) => reject(new Error(`fake server exited with ${code}`)));
        });
        serverUrl = (JSON.parse(firstLine) as { listening: string }).listening;
    }, 120_000);

    afterAll(() => {
        server?.kill();
        if (binDir) {
            fs.rmSync(binDir, { recursive: true, force: true });
        }
    });

    it.each(SCENARIOS.map((s) => [s.id, s] as const))(
        "%s",
        async (_id, scenario) => {
            const driver = new Driver(scenario, serverUrl);
            try {
                await driver.run();
            } finally {
                driver.restore();
            }
        },
        60_000,
    );
});

class Driver {
    private readonly steps: Step[];
    private readonly dir: string;
    private readonly savedEnv = new Map<string, string | undefined>();
    private readonly visible: string[] = [];
    private readonly consoleSpies: Array<{ mockRestore(): void }> = [];
    private now = CLOCK_START;

    constructor(
        private readonly scenario: Scenario,
        private readonly serverUrl: string,
    ) {
        this.steps = scenario.driver?.steps ?? [];
        this.dir = fs.mkdtempSync(path.join(os.tmpdir(), `wif-${scenario.id}-`));
    }

    public async run(): Promise<void> {
        const setup = await this.reset();
        const client = this.client(setup.base_url);
        for (const step of this.steps) {
            if (step.advance_clock !== undefined) {
                this.writeClock(this.now + step.advance_clock);
                continue;
            }
            const expected = step.expect ?? "ok";
            if (step.websocket !== undefined) {
                expect(await this.openWebSocket(client, step.websocket)).toEqual(expected);
                continue;
            }
            const [method, callPath] = (step.call ?? "").split(" ");
            expect(`${method} ${callPath}`).toEqual("GET /v1/user");
            const n = step.parallel ?? 1;
            const outcomes = await Promise.all(Array.from({ length: n }, () => this.callUser(client)));
            expect(outcomes).toEqual(Array(n).fill(expected));
        }
        await this.checkReport();
    }

    public restore(): void {
        for (const spy of this.consoleSpies) {
            spy.mockRestore();
        }
        for (const [name, value] of this.savedEnv) {
            if (value === undefined) {
                delete process.env[name];
            } else {
                process.env[name] = value;
            }
        }
        fs.rmSync(this.dir, { recursive: true, force: true });
    }

    private async reset(): Promise<{ base_url: string; env: Record<string, string>; source_token: string }> {
        const { driver: _driverHalf, ...serverHalf } = this.scenario;
        const response = await fetch(`${this.serverUrl}/_control/reset`, {
            method: "POST",
            body: JSON.stringify(serverHalf),
        });
        expect(response.status).toBe(200);
        const setup = (await response.json()) as {
            base_url: string;
            env: Record<string, string>;
            source_token: string;
        };

        for (const name of new Set([
            ...ENV_TO_CLEAR,
            ...Object.keys(setup.env),
            ...Object.keys(this.scenario.driver?.env ?? {}),
        ])) {
            this.savedEnv.set(name, process.env[name]);
            delete process.env[name];
        }
        Object.assign(process.env, setup.env, this.scenario.driver?.env ?? {});

        this.writeClock(CLOCK_START);
        process.env.ELEVENLABS_TEST_CLOCK_PATH = path.join(this.dir, "clock");

        fs.writeFileSync(path.join(this.dir, "wif.json"), JSON.stringify(this.config(setup.source_token)));
        if (this.scenario.driver?.env_config) {
            process.env.ELEVENLABS_WIF_CONFIG = path.join(this.dir, "wif.json");
        }

        for (const method of ["log", "info", "warn", "error", "debug"] as const) {
            this.consoleSpies.push(
                jest.spyOn(console, method).mockImplementation((...args: unknown[]) => {
                    this.visible.push(args.map(String).join(" "));
                }),
            );
        }
        return setup;
    }

    private config(sourceToken: string): Record<string, unknown> {
        const source = this.scenario.source;
        let tokenSource: Record<string, unknown>;
        if (source.type === "static") {
            fs.writeFileSync(path.join(this.dir, "source-token"), sourceToken);
            tokenSource = { type: "file", path: "source-token" };
        } else {
            tokenSource = { type: source.type === "github" ? "github_actions" : source.type };
            if (source.audience) {
                tokenSource.audience = source.audience;
            }
        }
        const config: Record<string, unknown> = {
            type: "elevenlabs_workload_identity_federation",
            version: 1,
            pool: this.scenario.pool,
            resource: this.scenario.resource,
            token_source: tokenSource,
        };
        if (this.scenario.scope) {
            config.scope = this.scenario.scope;
        }
        return config;
    }

    private client(baseUrl: string): ElevenLabsClient {
        const logging = {
            level: "debug" as const,
            silent: false,
            logger: {
                debug: (m: string, ...a: unknown[]) => this.log(m, a),
                info: (m: string, ...a: unknown[]) => this.log(m, a),
                warn: (m: string, ...a: unknown[]) => this.log(m, a),
                error: (m: string, ...a: unknown[]) => this.log(m, a),
            },
        };
        if (this.scenario.driver?.client === "api_key_arg") {
            return new ElevenLabsClient({ baseUrl, apiKey: this.scenario.driver.api_key, logging });
        }
        if (this.scenario.driver?.env_config) {
            // The client must find ELEVENLABS_WIF_CONFIG on its own, so environment precedence is what runs.
            return new ElevenLabsClient({ baseUrl, logging });
        }
        const credentials = WorkloadIdentityCredentials.fromFile(path.join(this.dir, "wif.json"));
        return new ElevenLabsClient({ baseUrl, credentials, logging });
    }

    private log(message: string, args: unknown[]): void {
        this.visible.push(`${message} ${JSON.stringify(args)}`);
    }

    private writeClock(value: number): void {
        this.now = value;
        const file = path.join(this.dir, "clock");
        fs.writeFileSync(`${file}.tmp`, String(value));
        fs.renameSync(`${file}.tmp`, file);
    }

    /** The generated endpoint; its schema rejects the fake server's body, which still means HTTP succeeded. */
    private async callUser(client: ElevenLabsClient): Promise<Outcome> {
        try {
            await client.user.get({}, { maxRetries: 0 });
            return "ok";
        } catch (e) {
            return this.classify(e);
        }
    }

    private classify(e: unknown): Outcome {
        if (e instanceof ParseError) {
            return "ok";
        }
        if (e instanceof ElevenLabsWifError) {
            this.visible.push(e.message);
            return e.category;
        }
        if (e instanceof ElevenLabsError && e.statusCode !== undefined) {
            this.visible.push(e.message);
            return e.statusCode;
        }
        throw e;
    }

    /** Opens a socket through the SDK's own connect path and closes it right after the handshake. */
    private async openWebSocket(client: ElevenLabsClient, socketPath: string): Promise<Outcome> {
        expect(socketPath).toEqual("/v1/speech-to-text/realtime");
        let connection: Awaited<ReturnType<typeof client.speechToText.realtime.connect>>;
        try {
            connection = await client.speechToText.realtime.connect({
                modelId: "scribe_v2_realtime",
                audioFormat: AudioFormat.PCM_16000,
                sampleRate: 16000,
            });
        } catch (e) {
            return this.classify(e);
        }
        const opened = await new Promise<Outcome>((resolve) => {
            connection.on(RealtimeEvents.OPEN, () => resolve("ok"));
            connection.on(RealtimeEvents.ERROR, (error) => resolve(`websocket error: ${String(error)}`));
            connection.on(RealtimeEvents.CLOSE, () => resolve("closed before open"));
        });
        connection.close();
        return opened;
    }

    private async checkReport(): Promise<void> {
        const response = await fetch(`${this.serverUrl}/_control/report`);
        const report = (await response.json()) as { passed: boolean; failures: string[]; secrets: string[] };
        expect(report.failures).toEqual([]);
        expect(report.passed).toBe(true);
        const visible = this.visible.join("\n");
        // A count only: the assertion message must not repeat the leaked values.
        const leaked = report.secrets.filter((s) => visible.includes(s)).length;
        expect(leaked).toBe(0);
    }
}
