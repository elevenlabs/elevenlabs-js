import type { APIResponse } from "../../core/fetcher/APIResponse";
import type { Fetcher, FetchFunction } from "../../core/fetcher/Fetcher";
import { ElevenLabsWifError, tokenRejected } from "./errors";
import type { TokenManager } from "./token";
import { requireSecureTransport } from "./urls";

const INVALID_WIF_TOKEN = "invalid_wif_token";

/** Where a client's WIF auth rides along on its options; object spread copies symbol keys too. */
export const WIF_AUTH: unique symbol = Symbol.for("elevenlabs.wif.auth");

/** Sends the WIF token, never xi-api-key, and retries once with a fresh token on a 401 invalid_wif_token. */
export class WorkloadIdentityAuth {
    constructor(
        public readonly manager: TokenManager,
        private readonly baseUrl: () => Promise<string>,
        private readonly transport: typeof fetch,
    ) {}

    /** The client's `fetch` option: generated endpoints and `client.fetch()` both send through it. */
    public readonly fetch: typeof fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        // Only the configured API host gets the token: `client.fetch()` also takes absolute URLs to other hosts.
        if (!(await this.targetsBaseUrl(url))) {
            return this.transport(input, init);
        }
        // Checked on the URL being sent, every time: the base URL supplier may change after the exchange.
        requireSecureTransport(url, "a request carrying the WIF token");
        const send = (token: string) => {
            const headers = new Headers(input instanceof Request ? input.headers : undefined);
            for (const [key, value] of new Headers(init?.headers).entries()) {
                headers.set(key, value);
            }
            headers.delete("xi-api-key");
            headers.set("Authorization", `Bearer ${token}`);
            return input instanceof Request
                ? this.transport(new Request(input, { ...init, headers }))
                : this.transport(input, { ...init, headers });
        };
        // The request's own signal (its timeout and any caller abort) also ends the wait for a token.
        const signal = init?.signal ?? (input instanceof Request ? input.signal : undefined) ?? undefined;
        const token = await this.manager.getToken(signal);
        let response = await send(token);
        if (response.status !== 401 || !(await isInvalidWifToken(response))) {
            return response;
        }
        this.manager.invalidate(token);
        if (!isReplayable(input, init)) {
            throw tokenRejected("the token expired and the request body cannot be replayed");
        }
        response = await send(await this.manager.getToken(signal));
        if (response.status === 401 && (await isInvalidWifToken(response))) {
            throw tokenRejected("the API rejected a fresh token");
        }
        return response;
    };

    /** Wraps the client's fetcher so a WIF failure inside `fetch` surfaces as itself, not a generic error. */
    public wrapFetcher(base: FetchFunction): FetchFunction {
        return async <R = unknown>(args: Fetcher.Args): Promise<APIResponse<R, Fetcher.Error>> => {
            const response = await base<R>({ ...args, fetchFn: args.fetchFn ?? this.fetch });
            if (
                !response.ok &&
                response.error.reason === "unknown" &&
                response.error.cause instanceof ElevenLabsWifError
            ) {
                throw response.error.cause;
            }
            return response;
        };
    }

    /** The bearer header for a WebSocket handshake to `uri`, which must be wss (plain ws only on loopback). */
    public async headers(uri: string): Promise<Record<string, string>> {
        requireSecureTransport(uri, "a WebSocket handshake carrying the WIF token");
        return { Authorization: `Bearer ${await this.manager.getToken()}` };
    }

    private async targetsBaseUrl(url: string): Promise<boolean> {
        try {
            return new URL(url).origin === new URL(await this.baseUrl()).origin;
        } catch {
            return false;
        }
    }
}

/** The WIF auth attached to a client's options, if the client uses WIF. */
export function getWifAuth(options: unknown): WorkloadIdentityAuth | undefined {
    const auth = (options as { [WIF_AUTH]?: unknown } | undefined)?.[WIF_AUTH];
    return auth instanceof WorkloadIdentityAuth ? auth : undefined;
}

async function isInvalidWifToken(response: Response): Promise<boolean> {
    try {
        const body = (await response.clone().json()) as { detail?: { status?: unknown } } | null;
        return body?.detail?.status === INVALID_WIF_TOKEN;
    } catch {
        return false;
    }
}

/** Streamed bodies are consumed by the first attempt and cannot be sent again. */
function isReplayable(input: RequestInfo | URL, init: RequestInit | undefined): boolean {
    if (input instanceof Request && input.body !== null && init?.body === undefined) {
        return false;
    }
    const body: unknown = init?.body;
    if (body === undefined || body === null || typeof body === "string") {
        return true;
    }
    if (body instanceof ArrayBuffer || ArrayBuffer.isView(body) || body instanceof URLSearchParams) {
        return true;
    }
    if (typeof Blob !== "undefined" && body instanceof Blob) {
        return true;
    }
    if (typeof FormData !== "undefined" && body instanceof FormData) {
        return true;
    }
    return false;
}
