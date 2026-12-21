import * as core from '../../core';
import {
  DefaultSharingGroupConfigPermissionLevel,
  defaultSharingGroupConfigPermissionLevel,
} from './DefaultSharingGroupConfigPermissionLevel';

export interface DefaultSharingGroupConfig {
  /** The ID of the group to share with */
  groupId: string;
  /** The permission level to grant to the group */
  permissionLevel: DefaultSharingGroupConfigPermissionLevel;
}
/**
 * zurg schema for the DefaultSharingGroupConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const defaultSharingGroupConfig: core.serialization.Schema<any, DefaultSharingGroupConfig> =
  core.serialization.object({
    groupId: core.serialization.property('group_id', core.serialization.string()),
    permissionLevel: core.serialization.property(
      'permission_level',
      core.serialization.lazy(() => defaultSharingGroupConfigPermissionLevel),
    ),
  });
export const defaultSharingGroupConfigResponse = defaultSharingGroupConfig;
export const defaultSharingGroupConfigRequest = defaultSharingGroupConfig;
