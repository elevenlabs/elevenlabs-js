import type { Logger } from "../../core/logging/logger";
import * as clock from "./clock";
import { exchangeUnavailable } from "./errors";
import type { Exchanger } from "./exchange";

const MAX_REFRESH_MARGIN_SECONDS = 300;
const HARD_FLOOR_SECONDS = 10;

/** Holds one client's access token in memory and refreshes it lazily; concurrent callers share one exchange. */
export class TokenManager {
    private token: string | undefined;
    private expiresAt = 0;
    private lifetime = 0;
    private flight: Promise<void> | undefined;

    constructor(
        private readonly exchanger: Exchanger,
        private readonly logger: Logger,
    ) {
        if (clock.testClockActive()) {
            logger.warn(
                `ElevenLabs WIF test clock active: token expiry follows ${clock.TEST_CLOCK_ENV}, not real time`,
            );
        }
    }

    /** `signal` ends only this caller's wait; the shared refresh carries on for the others. */
    public async getToken(signal?: AbortSignal): Promise<string> {
        for (;;) {
            if (signal?.aborted) {
                throw abortError();
            }
            const margin = Math.max(Math.min(MAX_REFRESH_MARGIN_SECONDS, this.lifetime / 2), HARD_FLOOR_SECONDS);
            if (this.token !== undefined && this.remaining() >= margin) {
                return this.token;
            }
            if (this.flight === undefined) {
                this.flight = this.refresh().finally(() => {
                    this.flight = undefined;
                });
            }
            let failure: unknown;
            try {
                await abortable(this.flight, signal);
            } catch (e) {
                if (signal?.aborted) {
                    throw e;
                }
                failure = e;
            }
            if (failure === undefined) {
                // Any unexpired token right after a refresh, even one shorter than the margin; it is gone only
                // if a 401 dropped it meanwhile, and then we go again.
                if (this.token !== undefined && this.remaining() > 0) {
                    return this.token;
                }
                continue;
            }
            // Soft failure: the old token is still good for a while.
            if (this.token !== undefined && this.remaining() > HARD_FLOOR_SECONDS) {
                return this.token;
            }
            throw failure;
        }
    }

    /** Drops the cached token, but only if it is still the one that was rejected. */
    public invalidate(token: string): void {
        if (this.token === token) {
            this.token = undefined;
        }
    }

    private remaining(): number {
        return this.expiresAt - clock.now();
    }

    private async refresh(): Promise<void> {
        let result: Awaited<ReturnType<Exchanger["exchange"]>>;
        try {
            result = await this.exchanger.exchange();
            // A token that lapsed while its response was in flight would only start another exchange.
            if (result.sentAt + result.expiresIn <= clock.now()) {
                throw exchangeUnavailable("the issued token expired before it could be used");
            }
        } catch (e) {
            const category = (e as { category?: string }).category ?? "error";
            if (this.token !== undefined && this.remaining() > HARD_FLOOR_SECONDS) {
                this.logger.warn(`ElevenLabs WIF token refresh failed (${category}); using the current token`);
            }
            this.logger.debug(
                `ElevenLabs WIF exchange failed: pool=${this.exchanger.pool} resource=${this.exchanger.resource} outcome=${category}`,
            );
            throw e;
        }
        this.token = result.accessToken;
        this.expiresAt = result.sentAt + result.expiresIn;
        this.lifetime = result.expiresIn;
        this.logger.debug(
            `ElevenLabs WIF exchange succeeded: pool=${this.exchanger.pool} resource=${this.exchanger.resource} scope=${result.scope} expires_in=${Math.floor(result.expiresIn)}`,
        );
    }
}

/** What fetch throws when aborted; the generated fetcher maps it to a timeout or a user abort. */
function abortError(): Error {
    // A plain Error, not a DOMException: the fetcher's `instanceof Error` must hold in every realm.
    const error = new Error("The operation was aborted");
    error.name = "AbortError";
    return error;
}

/** Waits for `promise` unless `signal` aborts first; `promise` itself keeps running. */
function abortable<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T> {
    if (signal === undefined) {
        return promise;
    }
    return new Promise<T>((resolve, reject) => {
        const onAbort = () => reject(abortError());
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then(
            (value) => {
                signal.removeEventListener("abort", onAbort);
                resolve(value);
            },
            (error: unknown) => {
                signal.removeEventListener("abort", onAbort);
                reject(error);
            },
        );
    });
}
