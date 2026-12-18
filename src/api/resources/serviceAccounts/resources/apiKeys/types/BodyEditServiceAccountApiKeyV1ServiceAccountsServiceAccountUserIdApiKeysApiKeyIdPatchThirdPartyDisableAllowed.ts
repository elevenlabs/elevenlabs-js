import * as core from '../../../../../../core';
import { ThirdPartyDisableAllowed2, thirdPartyDisableAllowed2 } from './ThirdPartyDisableAllowed2';

/**
 * Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace's default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.
 */
export type BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed =
  boolean | ThirdPartyDisableAllowed2;

export const bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed: core.serialization.Schema<
  any,
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed
> = core.serialization.undiscriminatedUnion([
  core.serialization.boolean(),
  core.serialization.lazy(() => thirdPartyDisableAllowed2),
]);
export const accountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowedResponse =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed;
export const accountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowedRequest =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed;
