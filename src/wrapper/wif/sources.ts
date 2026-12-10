import * as fs from "fs";
import { env } from "./env";
import { describeHttpError, ElevenLabsWifError, sourceMisconfigured, sourceUnavailable } from "./errors";
import { requireHttpsOrLoopback } from "./urls";

export const MAX_SOURCE_TOKEN_BYTES: number = 16 * 1024;
export const SOURCE_TIMEOUT_MS = 5000;
/** How long a callback or custom source may take before the attempt counts as failed. */
export const SOURCE_FETCH_TIMEOUT_MS = 10_000;

const GCE_METADATA_HOST_ENV = "GCE_METADATA_HOST";
const GCE_METADATA_DEFAULT_HOST = "metadata.google.internal";
const AZURE_IMDS_ENV = "AZURE_POD_IDENTITY_AUTHORITY_HOST";
const AZURE_IMDS_DEFAULT = "http://169.254.169.254";
/** Set by Azure App Service, Functions and Container Apps, whose managed identity endpoint is not VM IMDS. */
const AZURE_APP_IDENTITY_ENV = "IDENTITY_ENDPOINT";

/** Produces one source ID token per call. Subclasses implement `fetchRaw`. */
export abstract class TokenSource {
    /** Bounds `fetchRaw`, so a source that never settles cannot hold up every later refresh; undefined for none. */
    protected readonly fetchTimeoutMs: number | undefined = SOURCE_FETCH_TIMEOUT_MS;

    public async fetch(): Promise<string> {
        let raw: string;
        try {
            raw = await this.fetchRawWithin(this.fetchTimeoutMs);
        } catch (e) {
            if (e instanceof ElevenLabsWifError) {
                throw e;
            }
            throw sourceUnavailable(`${this.describe()}: ${describeHttpError(e)}`);
        }
        return checkJws(this.describe(), raw);
    }

    /** `signal` aborts once the source has run out of time; the result is no longer awaited then. */
    protected abstract fetchRaw(signal?: AbortSignal): Promise<string>;

    private fetchRawWithin(timeoutMs: number | undefined): Promise<string> {
        if (timeoutMs === undefined) {
            return this.fetchRaw();
        }
        const signal = AbortSignal.timeout(timeoutMs);
        return new Promise<string>((resolve, reject) => {
            const onTimeout = () =>
                reject(sourceUnavailable(`${this.describe()} did not answer within ${timeoutMs / 1000} s`));
            signal.addEventListener("abort", onTimeout, { once: true });
            this.fetchRaw(signal).then(
                (value) => {
                    signal.removeEventListener("abort", onTimeout);
                    resolve(value);
                },
                (error: unknown) => {
                    signal.removeEventListener("abort", onTimeout);
                    reject(error);
                },
            );
        });
    }

    public abstract describe(): string;
}

/** Trims and checks the value is one compact JWS under 16 KB, without quoting it on failure. */
export function checkJws(where: string, value: unknown): string {
    if (typeof value !== "string") {
        throw sourceUnavailable(`${where} did not return a string`);
    }
    const token = value.trim();
    if (Buffer.byteLength(token, "utf-8") > MAX_SOURCE_TOKEN_BYTES) {
        throw sourceUnavailable(`${where} returned a token over 16 KB`);
    }
    const parts = token.split(".");
    if (parts.length !== 3 || !parts.every(isBase64Url)) {
        throw sourceUnavailable(`${where} did not return a single JWS`);
    }
    return token;
}

function isBase64Url(part: string): boolean {
    return part.length > 0 && part.length % 4 !== 1 && /^[A-Za-z0-9_-]+$/.test(part);
}

/** A GET or POST with no redirects and the source timeout; returns the 200 body. */
export async function request(
    url: string,
    where: string,
    init: { method?: string; headers?: Record<string, string>; body?: string } = {},
): Promise<string> {
    let response: Response;
    let body: string;
    try {
        response = await fetch(url, {
            method: init.method ?? "GET",
            headers: init.headers,
            body: init.body,
            redirect: "manual",
            signal: AbortSignal.timeout(SOURCE_TIMEOUT_MS),
        });
        body = await response.text();
    } catch (e) {
        throw sourceUnavailable(`${where}: ${describeHttpError(e)}`);
    }
    if (response.status !== 200) {
        throw sourceUnavailable(`${where} answered HTTP ${response.status}`);
    }
    return body;
}

function jsonString(body: string, field: string): string | undefined {
    try {
        const value = (JSON.parse(body) as Record<string, unknown> | null)?.[field];
        return typeof value === "string" ? value : undefined;
    } catch {
        return undefined;
    }
}

export class FileSource extends TokenSource {
    constructor(
        public readonly path: string,
        public readonly jsonField?: string,
    ) {
        super();
    }

    public describe(): string {
        return `file source ${this.path}`;
    }

    protected async fetchRaw(): Promise<string> {
        const fail = (cause: string) => sourceUnavailable(`${this.describe()}${cause}`);
        // Non-blocking open, then fstat: a FIFO or device is rejected without ever blocking.
        const flags = fs.constants.O_RDONLY | (process.platform === "win32" ? 0 : (fs.constants.O_NONBLOCK ?? 0));
        let handle: fs.promises.FileHandle;
        try {
            handle = await fs.promises.open(this.path, flags);
        } catch (e) {
            throw fail(`: ${(e as { code?: string }).code ?? "cannot open"}`);
        }
        let data: Buffer;
        try {
            const stat = await handle.stat();
            if (!stat.isFile()) {
                throw fail(" is not a regular file");
            }
            const buffer = Buffer.alloc(MAX_SOURCE_TOKEN_BYTES + 1);
            let length = 0;
            while (length < buffer.length) {
                const { bytesRead } = await handle.read(buffer, length, buffer.length - length, length);
                if (bytesRead === 0) {
                    break;
                }
                length += bytesRead;
            }
            data = buffer.subarray(0, length);
        } catch (e) {
            if (e instanceof ElevenLabsWifError) {
                throw e;
            }
            throw fail(`: ${(e as { code?: string }).code ?? "cannot read"}`);
        } finally {
            await handle.close().catch(() => undefined);
        }
        if (data.length > MAX_SOURCE_TOKEN_BYTES) {
            throw fail(" is over 16 KB");
        }
        const text = data.toString("utf-8");
        if (this.jsonField === undefined) {
            return text;
        }
        const value = jsonString(text, this.jsonField);
        if (value === undefined) {
            throw fail(` has no string field ${this.jsonField}`);
        }
        return value;
    }
}

export class EnvSource extends TokenSource {
    constructor(public readonly name: string) {
        super();
    }

    public describe(): string {
        return `env source ${this.name}`;
    }

    protected async fetchRaw(): Promise<string> {
        const value = env(this.name);
        if (value === undefined) {
            throw sourceMisconfigured(`${this.name} is unset or empty`);
        }
        return value;
    }
}

export class CallbackSource extends TokenSource {
    constructor(private readonly callback: (signal?: AbortSignal) => string | Promise<string>) {
        super();
    }

    public describe(): string {
        return "callback source";
    }

    protected async fetchRaw(signal?: AbortSignal): Promise<string> {
        let value: unknown;
        try {
            value = await this.callback(signal);
        } catch (e) {
            throw sourceUnavailable(`callback raised ${(e as { name?: string } | undefined)?.name ?? "an error"}`);
        }
        if (typeof value !== "string") {
            throw sourceUnavailable("callback did not return a string");
        }
        return value;
    }
}

export class GitHubActionsSource extends TokenSource {
    constructor(public readonly audience: string) {
        super();
    }

    public describe(): string {
        return "github_actions source";
    }

    protected async fetchRaw(): Promise<string> {
        const url = env("ACTIONS_ID_TOKEN_REQUEST_URL");
        const token = env("ACTIONS_ID_TOKEN_REQUEST_TOKEN");
        if (url === undefined || token === undefined) {
            const missing = [
                url === undefined ? "ACTIONS_ID_TOKEN_REQUEST_URL" : undefined,
                token === undefined ? "ACTIONS_ID_TOKEN_REQUEST_TOKEN" : undefined,
            ].filter((n) => n !== undefined);
            throw sourceMisconfigured(`${missing.join(" and ")} not set`);
        }
        // The request token is a bearer credential: never sent over plain http off loopback.
        try {
            requireHttpsOrLoopback(url, "ACTIONS_ID_TOKEN_REQUEST_URL");
        } catch {
            throw sourceMisconfigured("ACTIONS_ID_TOKEN_REQUEST_URL must be https (plain http only on loopback)");
        }
        const target = new URL(url);
        target.searchParams.append("audience", this.audience);
        const body = await request(target.toString(), this.describe(), {
            headers: { Authorization: `Bearer ${token}` },
        });
        const value = jsonString(body, "value");
        if (value === undefined) {
            throw sourceUnavailable(`${this.describe()} response has no value`);
        }
        return value;
    }
}

export class GcpSource extends TokenSource {
    constructor(public readonly audience: string) {
        super();
    }

    public describe(): string {
        return "gcp source";
    }

    protected async fetchRaw(): Promise<string> {
        const host = env(GCE_METADATA_HOST_ENV) ?? GCE_METADATA_DEFAULT_HOST;
        let url: URL;
        try {
            url = new URL(`http://${host}/computeMetadata/v1/instance/service-accounts/default/identity`);
        } catch {
            throw sourceMisconfigured(`${GCE_METADATA_HOST_ENV} is not a host`);
        }
        url.searchParams.append("audience", this.audience);
        url.searchParams.append("format", "full");
        return request(url.toString(), this.describe(), { headers: { "Metadata-Flavor": "Google" } });
    }
}

export class AzureSource extends TokenSource {
    constructor(
        public readonly audience: string,
        public readonly clientId?: string,
    ) {
        super();
    }

    public describe(): string {
        return "azure source";
    }

    protected async fetchRaw(): Promise<string> {
        // App Service, Functions and Container Apps have no VM IMDS: without this, the fetch would time out.
        if (env(AZURE_IMDS_ENV) === undefined && env(AZURE_APP_IDENTITY_ENV) !== undefined) {
            throw sourceMisconfigured(
                `${AZURE_APP_IDENTITY_ENV} is set: App Service, Functions and Container Apps are not supported by the azure source; use a callback source`,
            );
        }
        const base = (env(AZURE_IMDS_ENV) ?? AZURE_IMDS_DEFAULT).replace(/\/+$/, "");
        let url: URL;
        try {
            url = new URL(`${base}/metadata/identity/oauth2/token`);
        } catch {
            throw sourceMisconfigured(`${AZURE_IMDS_ENV} is not a URL`);
        }
        url.searchParams.append("api-version", "2018-02-01");
        url.searchParams.append("resource", this.audience);
        if (this.clientId !== undefined) {
            url.searchParams.append("client_id", this.clientId);
        }
        const body = await request(url.toString(), this.describe(), { headers: { Metadata: "true" } });
        const value = jsonString(body, "access_token");
        if (value === undefined) {
            throw sourceUnavailable(`${this.describe()} response has no access_token`);
        }
        return value;
    }
}
