import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  keyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimitRequest,
  keyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimitResponse,
} from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimit';
import type { CharacterLimit2 } from './CharacterLimit2';

export const BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimit: core.serialization.Schema<
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimit.Raw,
  ElevenLabs.serviceAccounts.apiKeys.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimit
> = keyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimitResponse;

export declare namespace BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchCharacterLimit {
  export type Raw = number | CharacterLimit2.Raw;
}
