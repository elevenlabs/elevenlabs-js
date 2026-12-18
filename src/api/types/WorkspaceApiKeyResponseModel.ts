import * as core from '../../core';
import { PermissionType, permissionType } from './PermissionType';
import { LockReason, lockReason } from './LockReason';
import { PlatformLimits, platformLimits } from './PlatformLimits';

export interface WorkspaceApiKeyResponseModel {
  name: string;
  hint: string;
  keyId: string;
  serviceAccountUserId: string;
  createdAtUnix?: number;
  isDisabled?: boolean;
  permissions?: PermissionType[];
  disableReason?: LockReason;
  /** Maximum number of credits allowed in the current billing period. */
  characterLimit?: number;
  /** Credits already used in the current billing period. */
  characterCount?: number;
  hashedXiApiKey: string;
  allowedIps?: string[];
  thirdPartyDisableAllowed?: boolean;
  /** Per-API-key concurrency limits (TTS/dubbing/music). Enterprise-only. */
  platformLimits?: PlatformLimits;
  /** Unix timestamp (seconds) after which this API key stops working. Null means the key never expires. */
  expiresAtUnix?: number;
}
/**
 * zurg schema for the WorkspaceApiKeyResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceApiKeyResponseModel: core.serialization.Schema<
  any,
  WorkspaceApiKeyResponseModel
> = core.serialization.object({
  name: core.serialization.string(),
  hint: core.serialization.string(),
  keyId: core.serialization.property('key_id', core.serialization.string()),
  serviceAccountUserId: core.serialization.property(
    'service_account_user_id',
    core.serialization.string(),
  ),
  createdAtUnix: core.serialization.property(
    'created_at_unix',
    core.serialization.number().optional(),
  ),
  isDisabled: core.serialization.property('is_disabled', core.serialization.boolean().optional()),
  permissions: core.serialization.list(core.serialization.lazy(() => permissionType)).optional(),
  disableReason: core.serialization.property(
    'disable_reason',
    core.serialization.lazy(() => lockReason).optional(),
  ),
  characterLimit: core.serialization.property(
    'character_limit',
    core.serialization.number().optional(),
  ),
  characterCount: core.serialization.property(
    'character_count',
    core.serialization.number().optional(),
  ),
  hashedXiApiKey: core.serialization.property('hashed_xi_api_key', core.serialization.string()),
  allowedIps: core.serialization.property(
    'allowed_ips',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  thirdPartyDisableAllowed: core.serialization.property(
    'third_party_disable_allowed',
    core.serialization.boolean().optional(),
  ),
  platformLimits: core.serialization.property(
    'platform_limits',
    core.serialization.lazy(() => platformLimits).optional(),
  ),
  expiresAtUnix: core.serialization.property(
    'expires_at_unix',
    core.serialization.number().optional(),
  ),
});
export const workspaceApiKeyResponseModelResponse = workspaceApiKeyResponseModel;
export const workspaceApiKeyResponseModelRequest = workspaceApiKeyResponseModel;
