import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissionsRequest,
  apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissionsResponse,
} from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions';
import type { PermissionType } from '../../../../../types/PermissionType';
import type { Permissions22 } from './Permissions22';

export const BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions: core.serialization.Schema<
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions.Raw,
  ElevenLabs.serviceAccounts.apiKeys.BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions
> = apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissionsResponse;

export declare namespace BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions {
  export type Raw = PermissionType.Raw[] | Permissions22.Raw;
}
