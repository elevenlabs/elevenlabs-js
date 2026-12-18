import * as fs from "fs";
import * as path from "path";
import { AwsSource } from "./aws";
import { env } from "./env";
import { configInvalid } from "./errors";
import {
    AzureSource,
    CallbackSource,
    EnvSource,
    FileSource,
    GcpSource,
    GitHubActionsSource,
    TokenSource,
} from "./sources";

export const CONFIG_ENV = "ELEVENLABS_WIF_CONFIG";
const CONFIG_TYPE = "elevenlabs_workload_identity_federation";
const POOL_URN_PREFIX = "urn:elevenlabs-xi:workload_identity_federation:";
const RESOURCE_URN_PREFIX = "urn:elevenlabs-xi:api_key:";

const TOP_LEVEL_FIELDS = ["type", "version", "pool", "resource", "scope", "token_source"];
const SOURCE_FIELDS: Record<string, string[]> = {
    file: ["type", "path", "format", "json_field"],
    env: ["type", "name"],
    github_actions: ["type", "audience"],
    gcp: ["type", "audience"],
    azure: ["type", "audience", "client_id"],
    aws: ["type", "audience"],
};

export declare namespace WorkloadIdentityCredentials {
    interface Options {
        /** The pool URN, `urn:elevenlabs-xi:workload_identity_federation:…`. */
        pool: string;
        /** The API key URN to exchange for, `urn:elevenlabs-xi:api_key:…`. */
        resource: string;
        /**
         * Where each source ID token comes from: a source, or a function returning a fresh token per call. A
         * function gets 10 s per call; its `signal` aborts then, and the attempt counts as failed.
         */
        tokenSource: TokenSource | ((signal?: AbortSignal) => string | Promise<string>);
        /** Space-separated scopes to narrow the token to; all of the key's permissions when left out. */
        scope?: string;
    }
}

/** Workload identity federation settings: which pool and API key to exchange for, and the source token. */
export class WorkloadIdentityCredentials {
    public readonly pool: string;
    public readonly resource: string;
    public readonly scope: string | undefined;
    public readonly tokenSource: TokenSource;
    /** Where these credentials came from, for log lines. */
    public readonly origin: string;

    constructor(options: WorkloadIdentityCredentials.Options, origin = "argument") {
        if (!options.pool.startsWith(POOL_URN_PREFIX) || options.pool === POOL_URN_PREFIX) {
            throw configInvalid(`pool must start with ${POOL_URN_PREFIX}`);
        }
        if (!options.resource.startsWith(RESOURCE_URN_PREFIX) || options.resource === RESOURCE_URN_PREFIX) {
            throw configInvalid(`resource must start with ${RESOURCE_URN_PREFIX}`);
        }
        this.pool = options.pool;
        this.resource = options.resource;
        this.scope = options.scope;
        this.tokenSource =
            options.tokenSource instanceof TokenSource ? options.tokenSource : new CallbackSource(options.tokenSource);
        this.origin = origin;
    }

    /** Reads a WIF config file; relative source paths resolve against the file's directory. */
    public static fromFile(file: string): WorkloadIdentityCredentials {
        let text: string;
        try {
            text = fs.readFileSync(file, "utf-8");
        } catch (e) {
            throw configInvalid(`cannot read ${file}: ${(e as { code?: string }).code ?? "error"}`);
        }
        let config: unknown;
        try {
            config = JSON.parse(text);
        } catch {
            throw configInvalid(`${file} is not valid JSON`);
        }
        return WorkloadIdentityCredentials.fromConfig(config, {
            baseDir: path.dirname(path.resolve(file)),
            origin: `WIF config ${file}`,
        });
    }

    /** Builds from a parsed config. Platforms loading tenant configs should check pool and resource first. */
    public static fromConfig(
        config: unknown,
        options: { baseDir?: string; origin?: string } = {},
    ): WorkloadIdentityCredentials {
        if (!isObject(config)) {
            throw configInvalid("the config must be a JSON object");
        }
        rejectUnknown(config, TOP_LEVEL_FIELDS, "config");
        if (config.type !== CONFIG_TYPE) {
            throw configInvalid(`type must be ${CONFIG_TYPE}`);
        }
        if (config.version !== 1) {
            throw configInvalid("version must be 1");
        }
        const pool = string(config, "pool", "", true) as string;
        const resource = string(config, "resource", "", true) as string;
        const scope = string(config, "scope");
        const source = config.token_source;
        if (!isObject(source)) {
            throw configInvalid("token_source is required");
        }
        return new WorkloadIdentityCredentials(
            { pool, resource, scope, tokenSource: buildSource(source, pool, options.baseDir) },
            options.origin ?? "WIF config object",
        );
    }

    /** The config named by ELEVENLABS_WIF_CONFIG, or undefined when it is unset. */
    public static fromEnv(): WorkloadIdentityCredentials | undefined {
        const file = env(CONFIG_ENV);
        return file === undefined ? undefined : WorkloadIdentityCredentials.fromFile(file);
    }

    public toString(): string {
        return `WorkloadIdentityCredentials(pool=${this.pool}, resource=${this.resource})`;
    }
}

function buildSource(source: Record<string, unknown>, pool: string, baseDir: string | undefined): TokenSource {
    const kind = source.type;
    // Own properties only: `in` would also accept inherited names such as "constructor".
    // biome-ignore lint/suspicious/noPrototypeBuiltins: Object.hasOwn is ES2022; the SDK targets ES6.
    if (typeof kind !== "string" || !Object.prototype.hasOwnProperty.call(SOURCE_FIELDS, kind)) {
        throw configInvalid(`token_source.type must be one of ${Object.keys(SOURCE_FIELDS).sort().join(", ")}`);
    }
    rejectUnknown(source, SOURCE_FIELDS[kind] ?? [], "token_source");
    const p = "token_source.";
    const audience = string(source, "audience", p) ?? pool;
    switch (kind) {
        case "file": {
            let file = string(source, "path", p, true) as string;
            if (!path.isAbsolute(file) && baseDir !== undefined) {
                file = path.join(baseDir, file);
            }
            const format = string(source, "format", p) ?? "text";
            if (format !== "text" && format !== "json") {
                throw configInvalid("token_source.format must be text or json");
            }
            const jsonField = string(source, "json_field", p, format === "json");
            return new FileSource(file, format === "json" ? jsonField : undefined);
        }
        case "env":
            return new EnvSource(string(source, "name", p, true) as string);
        case "github_actions":
            return new GitHubActionsSource(audience);
        case "gcp":
            return new GcpSource(audience);
        case "azure":
            return new AzureSource(audience, string(source, "client_id", p));
        default:
            return new AwsSource(audience);
    }
}

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function rejectUnknown(obj: Record<string, unknown>, allowed: string[], where: string): void {
    const unknown = Object.keys(obj)
        .filter((k) => !allowed.includes(k))
        .sort();
    if (unknown.length > 0) {
        throw configInvalid(`unknown field ${where}.${unknown[0]}`);
    }
}

function string(obj: Record<string, unknown>, key: string, prefix = "", required = false): string | undefined {
    const value = obj[key];
    if (value === undefined || value === null) {
        if (required) {
            throw configInvalid(`${prefix}${key} is required`);
        }
        return undefined;
    }
    if (typeof value !== "string" || value === "") {
        throw configInvalid(`${prefix}${key} must be a non-empty string`);
    }
    return value;
}
