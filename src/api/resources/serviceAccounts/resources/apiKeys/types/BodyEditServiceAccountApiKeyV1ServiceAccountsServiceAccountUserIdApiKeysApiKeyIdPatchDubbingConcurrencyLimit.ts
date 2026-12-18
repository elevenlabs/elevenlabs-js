import * as core from '../../../../../../core';
import { DubbingConcurrencyLimit2, dubbingConcurrencyLimit2 } from './DubbingConcurrencyLimit2';

/**
 * Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.
 */
export type BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit =
  number | DubbingConcurrencyLimit2;

export const bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit: core.serialization.Schema<
  any,
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => dubbingConcurrencyLimit2),
]);
export const serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitResponse =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit;
export const serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitRequest =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit;
