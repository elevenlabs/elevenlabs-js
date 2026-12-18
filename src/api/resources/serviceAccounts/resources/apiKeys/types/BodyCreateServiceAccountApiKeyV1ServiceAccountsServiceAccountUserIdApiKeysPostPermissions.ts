import * as core from '../../../../../../core';
import { PermissionType, permissionType } from '../../../../../types/PermissionType';
import { Permissions21, permissions21 } from './Permissions21';

/**
 * The permissions of the XI API.
 */
export type BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions =
  PermissionType[] | Permissions21;

export const bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions: core.serialization.Schema<
  any,
  BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions
> = core.serialization.undiscriminatedUnion([
  core.serialization.list(core.serialization.lazy(() => permissionType)),
  core.serialization.lazy(() => permissions21),
]);
export const accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsResponse =
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions;
export const accountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissionsRequest =
  bodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions;
