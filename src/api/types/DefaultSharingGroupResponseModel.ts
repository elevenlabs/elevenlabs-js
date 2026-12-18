import * as core from '../../core';
import {
  WorkspaceGroupResponseModel,
  workspaceGroupResponseModel,
} from './WorkspaceGroupResponseModel';
import {
  DefaultSharingGroupResponseModelPermissionLevel,
  defaultSharingGroupResponseModelPermissionLevel,
} from './DefaultSharingGroupResponseModelPermissionLevel';

export interface DefaultSharingGroupResponseModel {
  group: WorkspaceGroupResponseModel;
  /** The permission level to grant to the group */
  permissionLevel: DefaultSharingGroupResponseModelPermissionLevel;
}
/**
 * zurg schema for the DefaultSharingGroupResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const defaultSharingGroupResponseModel: core.serialization.Schema<
  any,
  DefaultSharingGroupResponseModel
> = core.serialization.object({
  group: core.serialization.lazy(() => workspaceGroupResponseModel),
  permissionLevel: core.serialization.property(
    'permission_level',
    core.serialization.lazy(() => defaultSharingGroupResponseModelPermissionLevel),
  ),
});
export const defaultSharingGroupResponseModelResponse = defaultSharingGroupResponseModel;
export const defaultSharingGroupResponseModelRequest = defaultSharingGroupResponseModel;
