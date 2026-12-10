import { SDK_VERSION } from "../../version";
import * as clock from "./clock";
import { describeHttpError, ElevenLabsWifError, exchangeUnavailable, isPermanent, WifErrorCategory } from "./errors";
import type { TokenSource } from "./sources";
import { requireHttpsOrLoopback } from "./urls";

const GRANT_TYPE = "urn:ietf:params:oauth:grant-type:token-exchange";
const SUBJECT_TOKEN_TYPE = "urn:ietf:params:oauth:token-type:jwt";
const EXCHANGE_TIMEOUT_MS = 10_000;
const TRANSIENT_WAITS = [0.5, 1.0];
const RATE_LIMIT_WAITS = [1.0, 2.0, 4.0];
const MAX_RETRY_AFTER_SECONDS = 10.0;
const JITTER = 0.2;

export interface ExchangeResult {
    accessToken: string;
    expiresIn: number;
    scope: string;
    /** The WIF clock when the successful request was sent; expiry counts from here. */
    sentAt: number;
}

type Failure =
    | { kind: "transient"; error: ElevenLabsWifError }
    | { kind: "rate_limited"; retryAfter: number | undefined };

export interface ExchangerOptions {
    /** Resolves the client's base URL; the exchange goes to its /v1/oidc/token. */
    baseUrl: () => Promise<string>;
    pool: string;
    resource: string;
    scope: string | undefined;
    source: TokenSource;
    /** The client's own transport (its `fetch` option), or the global fetch. */
    fetch: typeof fetch;
}

/** POSTs to /v1/oidc/token with the spec's retries. */
export class Exchanger {
    constructor(private readonly options: ExchangerOptions) {}

    public get pool(): string {
        return this.options.pool;
    }

    public get resource(): string {
        return this.options.resource;
    }

    public async exchange(): Promise<ExchangeResult> {
        const base = await this.options.baseUrl();
        requireHttpsOrLoopback(base, "the client base URL");
        const url = `${base.replace(/\/+$/, "")}/v1/oidc/token`;
        let transient = 0;
        let rateLimited = 0;
        for (;;) {
            const outcome = await this.attempt(url);
            if (!("kind" in outcome)) {
                return outcome;
            }
            let wait: number;
            if (outcome.kind === "rate_limited") {
                const step = RATE_LIMIT_WAITS[rateLimited];
                if (step === undefined) {
                    throw exchangeUnavailable("rate limited (HTTP 429)");
                }
                rateLimited += 1;
                wait = outcome.retryAfter ?? jitter(step);
            } else {
                const step = TRANSIENT_WAITS[transient];
                if (step === undefined) {
                    throw outcome.error;
                }
                transient += 1;
                wait = jitter(step);
            }
            await new Promise((resolve) => setTimeout(resolve, wait * 1000));
        }
    }

    /** One attempt; final failures are thrown, retryable ones returned. */
    private async attempt(url: string): Promise<ExchangeResult | Failure> {
        let subjectToken: string;
        try {
            subjectToken = await this.options.source.fetch();
        } catch (e) {
            if (e instanceof ElevenLabsWifError && !isPermanent(e)) {
                return { kind: "transient", error: e };
            }
            throw e;
        }
        const form = new URLSearchParams({
            grant_type: GRANT_TYPE,
            subject_token: subjectToken,
            subject_token_type: SUBJECT_TOKEN_TYPE,
            audience: this.options.pool,
            resource: this.options.resource,
        });
        if (this.options.scope) {
            form.append("scope", this.options.scope);
        }
        const sentAt = clock.now();
        let response: Response;
        let body: string;
        try {
            response = await this.options.fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "User-Agent": `@elevenlabs/elevenlabs-js-wif/${SDK_VERSION}`,
                },
                body: form.toString(),
                redirect: "manual",
                signal: AbortSignal.timeout(EXCHANGE_TIMEOUT_MS),
            });
            body = await response.text();
        } catch (e) {
            return { kind: "transient", error: exchangeUnavailable(describeHttpError(e)) };
        }
        const status = response.status;
        if (status === 200) {
            return parseSuccess(body, sentAt);
        }
        if (status === 400) {
            throw rejected(body, subjectToken);
        }
        if (status === 429) {
            return { kind: "rate_limited", retryAfter: retryAfter(response) };
        }
        if (status >= 500) {
            return { kind: "transient", error: exchangeUnavailable(`HTTP ${status}`) };
        }
        throw exchangeUnavailable(`HTTP ${status}`);
    }
}

function jitter(seconds: number): number {
    return seconds * (1 - JITTER + Math.random() * 2 * JITTER);
}

function retryAfter(response: Response): number | undefined {
    const raw = response.headers.get("Retry-After")?.trim();
    const value = raw ? Number(raw) : Number.NaN;
    if (!Number.isFinite(value)) {
        return undefined;
    }
    return Math.min(Math.max(value, 0), MAX_RETRY_AFTER_SECONDS);
}

function parseSuccess(body: string, sentAt: number): ExchangeResult {
    const malformed = () => exchangeUnavailable("malformed 200 response");
    let v: Record<string, unknown>;
    try {
        v = JSON.parse(body) as Record<string, unknown>;
    } catch {
        throw malformed();
    }
    if (typeof v !== "object" || v === null) {
        throw malformed();
    }
    const token = v.access_token;
    const expiresIn = v.expires_in;
    if (typeof token !== "string" || token === "") {
        throw malformed();
    }
    if (typeof expiresIn !== "number" || !Number.isFinite(expiresIn) || expiresIn <= 0) {
        throw malformed();
    }
    if (typeof v.issued_token_type !== "string" || typeof v.token_type !== "string") {
        throw malformed();
    }
    return {
        accessToken: token,
        expiresIn,
        // Optional in RFC 8693 when it matches the request, and only logged.
        scope:
            v.scope === undefined || v.scope === null
                ? ""
                : typeof v.scope === "string"
                  ? v.scope
                  : JSON.stringify(v.scope),
        sentAt,
    };
}

function rejected(body: string, subjectToken: string): ElevenLabsWifError {
    let error: string | undefined;
    let description: string | undefined;
    try {
        const v = JSON.parse(body) as Record<string, unknown>;
        error = typeof v?.error === "string" ? v.error : undefined;
        description = typeof v?.error_description === "string" ? v.error_description : undefined;
    } catch {
        // A non-JSON 400 is still a rejection.
    }
    // A server that echoes the submitted token must not turn it into an error field or a logged message.
    const redact = (s: string | undefined) => (s === undefined ? undefined : s.split(subjectToken).join("[redacted]"));
    error = redact(error);
    description = redact(description);
    let message = `ElevenLabs WIF token exchange rejected (${error ?? "None"}): ${description ?? "None"}`;
    const claims = unverifiedClaims(subjectToken);
    if (claims !== undefined) {
        const claim = (k: string) => {
            const value = claims[k];
            return value === undefined ? "None" : typeof value === "string" ? value : JSON.stringify(value);
        };
        message += ` Source token: iss=${claim("iss")} aud=${claim("aud")} sub=${claim("sub")}`;
    }
    return new ElevenLabsWifError(WifErrorCategory.ExchangeRejected, message, { error, errorDescription: description });
}

/** The source token's payload, decoded without verification, for error messages only. */
function unverifiedClaims(token: string): Record<string, unknown> | undefined {
    try {
        const payload = token.split(".")[1] ?? "";
        const claims: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
        return typeof claims === "object" && claims !== null && !Array.isArray(claims)
            ? (claims as Record<string, unknown>)
            : undefined;
    } catch {
        return undefined;
    }
}
