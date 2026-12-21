import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  accountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowedRequest,
  accountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowedResponse,
} from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed';
import type { ThirdPartyDisableAllowed2 } from './ThirdPartyDisableAllowed2';

export const BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed: core.serialization.Schema<
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed.Raw,
  ElevenLabs.serviceAccounts.apiKeys.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed
> = accountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowedResponse;

export declare namespace BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchThirdPartyDisableAllowed {
  export type Raw = boolean | ThirdPartyDisableAllowed2.Raw;
}
