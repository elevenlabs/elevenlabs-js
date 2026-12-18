import * as core from '../../../../../../core';
import { IsEnabled2, isEnabled2 } from './IsEnabled2';

/**
 * Whether to enable or disable the API key.
 */
export type BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabled =
  boolean | IsEnabled2;

export const bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabled: core.serialization.Schema<
  any,
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabled
> = core.serialization.undiscriminatedUnion([
  core.serialization.boolean(),
  core.serialization.lazy(() => isEnabled2),
]);
export const apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabledResponse =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabled;
export const apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabledRequest =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchIsEnabled;
