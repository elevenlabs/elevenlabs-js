/** Categories from the WIF client behavior spec; identical in every SDK. */
export const WifErrorCategory = {
    ConfigInvalid: "config_invalid",
    SourceTokenUnavailable: "source_token_unavailable",
    ExchangeRejected: "exchange_rejected",
    ExchangeUnavailable: "exchange_unavailable",
    TokenRejected: "token_rejected",
} as const;

export type WifErrorCategory = (typeof WifErrorCategory)[keyof typeof WifErrorCategory];

/** A workload identity federation failure; branch on `category`, never on the message. */
export class ElevenLabsWifError extends Error {
    public readonly category: WifErrorCategory;
    /** The exchange's OAuth `error`, for exchange_rejected. */
    public readonly error: string | undefined;
    /** The exchange's OAuth `error_description`, for exchange_rejected. */
    public readonly errorDescription: string | undefined;

    constructor(
        category: WifErrorCategory,
        message: string,
        details: { error?: string; errorDescription?: string } = {},
    ) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
        this.name = "ElevenLabsWifError";
        this.category = category;
        this.error = details.error;
        this.errorDescription = details.errorDescription;
    }
}

function categorized(category: WifErrorCategory, cause: string): ElevenLabsWifError {
    return new ElevenLabsWifError(category, `ElevenLabs WIF ${category}: ${cause}`);
}

export function configInvalid(cause: string): ElevenLabsWifError {
    return categorized(WifErrorCategory.ConfigInvalid, cause);
}

export function sourceUnavailable(cause: string): ElevenLabsWifError {
    return categorized(WifErrorCategory.SourceTokenUnavailable, cause);
}

const permanent = new WeakSet<ElevenLabsWifError>();

/** A source_token_unavailable that no retry can fix, such as an unset variable or a refused URL. */
export function sourceMisconfigured(cause: string): ElevenLabsWifError {
    const error = sourceUnavailable(cause);
    permanent.add(error);
    return error;
}

/** Whether retrying the attempt that raised `error` is pointless. */
export function isPermanent(error: ElevenLabsWifError): boolean {
    return permanent.has(error);
}

export function exchangeUnavailable(cause: string): ElevenLabsWifError {
    return categorized(WifErrorCategory.ExchangeUnavailable, cause);
}

export function tokenRejected(cause: string): ElevenLabsWifError {
    return categorized(WifErrorCategory.TokenRejected, cause);
}

/** Describes a fetch failure without its URL, which can carry query parameters. */
export function describeHttpError(e: unknown): string {
    const err = e as { name?: string; cause?: { code?: string } } | undefined;
    if (err?.name === "TimeoutError" || err?.name === "AbortError") {
        return "timeout";
    }
    const code = err?.cause?.code;
    if (code === "ECONNREFUSED" || code === "ENOTFOUND" || code === "ECONNRESET" || code === "EAI_AGAIN") {
        return "connection failed";
    }
    return "request failed";
}
