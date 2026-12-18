import * as core from '../../../../../../core';
import { PermissionType, permissionType } from '../../../../../types/PermissionType';
import { Permissions22, permissions22 } from './Permissions22';

/**
 * The permissions of the XI API.
 */
export type BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions =
  PermissionType[] | Permissions22;

export const bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions: core.serialization.Schema<
  any,
  BodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions
> = core.serialization.undiscriminatedUnion([
  core.serialization.list(core.serialization.lazy(() => permissionType)),
  core.serialization.lazy(() => permissions22),
]);
export const apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissionsResponse =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions;
export const apiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissionsRequest =
  bodyEditServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdPatchPermissions;
