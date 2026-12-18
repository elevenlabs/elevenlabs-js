import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsRequest,
  accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsResponse,
} from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions';
import type { PermissionType } from '../../../../../types/PermissionType';
import type { Permissions21 } from './Permissions21';

export const BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions: core.serialization.Schema<
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions.Raw,
  ElevenLabs.serviceAccounts.apiKeys.BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions
> = accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsResponse;

export declare namespace BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions {
  export type Raw = PermissionType.Raw[] | Permissions21.Raw;
}
