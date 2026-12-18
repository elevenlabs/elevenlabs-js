import type { BaseClientOptions } from "../../BaseClient";
import * as core from "../../core";
import { ElevenLabsEnvironment } from "../../environments";
import * as errors from "../../errors";
import { WIF_AUTH, WorkloadIdentityAuth } from "./auth";
import { CONFIG_ENV, WorkloadIdentityCredentials } from "./credentials";
import { env } from "./env";
import { configInvalid } from "./errors";
import { Exchanger } from "./exchange";
import { TokenManager } from "./token";

const API_KEY_ENV = "ELEVENLABS_API_KEY";

/** Never yields a key, so the generated `apiKey ?? ELEVENLABS_API_KEY` fallback sends no xi-api-key. */
const NO_API_KEY = (): undefined => undefined;

type AuthOptions = BaseClientOptions & { credentials?: WorkloadIdentityCredentials };

/** Picks the credential. Precedence: explicit argument, then ELEVENLABS_API_KEY, then ELEVENLABS_WIF_CONFIG. */
export function resolveAuth<T extends AuthOptions>(options: T): T {
    const logger = core.logging.createLogger(options.logging);
    if (options.apiKey != null && options.credentials != null) {
        throw configInvalid("pass either apiKey or credentials, not both");
    }
    if (options.apiKey != null) {
        logger.info("ElevenLabs credentials: argument");
        return options;
    }
    let credentials = options.credentials;
    if (credentials == null) {
        const envKey = env(API_KEY_ENV);
        if (envKey !== undefined) {
            logger.info(`ElevenLabs credentials: env ${API_KEY_ENV}`);
            if (env(CONFIG_ENV) !== undefined) {
                logger.warn(`${API_KEY_ENV} is set, so ${CONFIG_ENV} is ignored`);
            }
            return { ...options, apiKey: envKey };
        }
        credentials = WorkloadIdentityCredentials.fromEnv();
        if (credentials === undefined) {
            const raw = typeof process === "undefined" ? undefined : process.env?.[API_KEY_ENV];
            if (raw != null) {
                // An empty ELEVENLABS_API_KEY was accepted before WIF existed; keep that.
                return { ...options, apiKey: raw };
            }
            throw new errors.ElevenLabsError({
                message:
                    "Please pass in your ElevenLabs API Key or export ELEVENLABS_API_KEY in your environment " +
                    "(or configure workload identity federation with credentials or ELEVENLABS_WIF_CONFIG).",
            });
        }
    }

    logger.info(`ElevenLabs credentials: ${credentials.origin} (pool ${credentials.pool})`);
    const baseUrl = async (): Promise<string> =>
        (await core.Supplier.get(options.baseUrl)) ??
        (await core.Supplier.get(options.environment)) ??
        ElevenLabsEnvironment.Production;
    const transport: typeof fetch = options.fetch ?? ((input, init) => fetch(input, init));
    const exchanger = new Exchanger({
        baseUrl,
        pool: credentials.pool,
        resource: credentials.resource,
        scope: credentials.scope,
        source: credentials.tokenSource,
        fetch: transport,
    });
    const auth = new WorkloadIdentityAuth(new TokenManager(exchanger, logger), baseUrl, transport);
    return {
        ...options,
        credentials,
        apiKey: NO_API_KEY,
        fetch: auth.fetch,
        fetcher: auth.wrapFetcher(options.fetcher ?? core.fetcher),
        [WIF_AUTH]: auth,
    } as T;
}
