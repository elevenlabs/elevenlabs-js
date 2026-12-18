import * as core from '../../../../../../core';
import {
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions,
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions,
} from './BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions';

export interface BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost {
  name: string;
  /** The permissions of the XI API. */
  permissions: BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions;
  /** The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit. */
  characterLimit?: number;
  /** List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. '10.0.0.0/24') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it. */
  allowedIps?: string[];
  /** Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace's default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled. */
  thirdPartyDisableAllowed?: boolean;
  /** Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers. */
  ttsConcurrencyLimit?: number;
  /** Maximum concurrent dubbing requests for this API key. Only available for enterprise customers. */
  dubbingConcurrencyLimit?: number;
  /** Maximum concurrent music generation requests for this API key. Only available for enterprise customers. */
  musicConcurrencyLimit?: number;
  /** Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails. */
  expiresAtUnix?: number;
}
/**
 * zurg schema for the BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost: core.serialization.Schema<
  any,
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost
> = core.serialization.object({
  name: core.serialization.string(),
  permissions: core.serialization.lazy(
    () => bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions,
  ),
  characterLimit: core.serialization.property(
    'character_limit',
    core.serialization.number().optional(),
  ),
  allowedIps: core.serialization.property(
    'allowed_ips',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  thirdPartyDisableAllowed: core.serialization.property(
    'third_party_disable_allowed',
    core.serialization.boolean().optional(),
  ),
  ttsConcurrencyLimit: core.serialization.property(
    'tts_concurrency_limit',
    core.serialization.number().optional(),
  ),
  dubbingConcurrencyLimit: core.serialization.property(
    'dubbing_concurrency_limit',
    core.serialization.number().optional(),
  ),
  musicConcurrencyLimit: core.serialization.property(
    'music_concurrency_limit',
    core.serialization.number().optional(),
  ),
  expiresAtUnix: core.serialization.property(
    'expires_at_unix',
    core.serialization.number().optional(),
  ),
});
export const createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostResponse =
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost;
export const createServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostRequest =
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPost;
