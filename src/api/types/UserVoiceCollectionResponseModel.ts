import * as core from '../../core';
import {
  UserVoiceCollectionResponseModelPermissionOnResource,
  userVoiceCollectionResponseModelPermissionOnResource,
} from './UserVoiceCollectionResponseModelPermissionOnResource';

export interface UserVoiceCollectionResponseModel {
  /** The ID of the voice collection. */
  collectionId: string;
  /** The title of the voice collection. */
  title: string;
  /** The icon of the voice collection. */
  icon: string;
  /** The caller's access role on the voice collection. */
  permissionOnResource: UserVoiceCollectionResponseModelPermissionOnResource;
}
/**
 * zurg schema for the UserVoiceCollectionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userVoiceCollectionResponseModel: core.serialization.Schema<
  any,
  UserVoiceCollectionResponseModel
> = core.serialization.object({
  collectionId: core.serialization.property('collection_id', core.serialization.string()),
  title: core.serialization.string(),
  icon: core.serialization.string(),
  permissionOnResource: core.serialization.property(
    'permission_on_resource',
    core.serialization.lazy(() => userVoiceCollectionResponseModelPermissionOnResource),
  ),
});
export const userVoiceCollectionResponseModelResponse = userVoiceCollectionResponseModel;
export const userVoiceCollectionResponseModelRequest = userVoiceCollectionResponseModel;
