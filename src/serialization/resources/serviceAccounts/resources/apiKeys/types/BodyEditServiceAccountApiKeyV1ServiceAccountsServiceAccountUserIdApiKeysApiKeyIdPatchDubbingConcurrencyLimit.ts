import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitRequest,
  serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitResponse,
} from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit';
import type { DubbingConcurrencyLimit2 } from './DubbingConcurrencyLimit2';

export const BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit: core.serialization.Schema<
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit.Raw,
  ElevenLabs.serviceAccounts.apiKeys.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit
> = serviceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimitResponse;

export declare namespace BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchDubbingConcurrencyLimit {
  export type Raw = number | DubbingConcurrencyLimit2.Raw;
}
