import * as core from '../../core';
import { WorkspaceResourceType, workspaceResourceType } from './WorkspaceResourceType';
import {
  ResourceMetadataResponseModelAnonymousAccessLevelOverride,
  resourceMetadataResponseModelAnonymousAccessLevelOverride,
} from './ResourceMetadataResponseModelAnonymousAccessLevelOverride';
import { ShareOptionResponseModel, shareOptionResponseModel } from './ShareOptionResponseModel';

export interface ResourceMetadataResponseModel {
  /** The ID of the resource. */
  resourceId: string;
  /** The name of the resource, if available. */
  resourceName?: string;
  /** Resource types that can be shared in the workspace. The name always need to match the collection names */
  resourceType: WorkspaceResourceType;
  /** The ID of the user who created the resource. */
  creatorUserId?: string;
  /** The access level for anonymous users. If None, the resource is not shared publicly. */
  anonymousAccessLevelOverride?: ResourceMetadataResponseModelAnonymousAccessLevelOverride;
  /** A mapping of grant slots to group IDs. Keys are the preset access roles plus workspace custom-role ids ('role_...'). When the resource is shared with a user, the group id is the user's id. */
  roleToGroupIds: Record<string, string[]>;
  /** List of options for sharing the resource further in the workspace. These are users who don't have access to the resource yet. */
  shareOptions: ShareOptionResponseModel[];
}
/**
 * zurg schema for the ResourceMetadataResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resourceMetadataResponseModel: core.serialization.Schema<
  any,
  ResourceMetadataResponseModel
> = core.serialization.object({
  resourceId: core.serialization.property('resource_id', core.serialization.string()),
  resourceName: core.serialization.property(
    'resource_name',
    core.serialization.string().optional(),
  ),
  resourceType: core.serialization.property(
    'resource_type',
    core.serialization.lazy(() => workspaceResourceType),
  ),
  creatorUserId: core.serialization.property(
    'creator_user_id',
    core.serialization.string().optional(),
  ),
  anonymousAccessLevelOverride: core.serialization.property(
    'anonymous_access_level_override',
    core.serialization
      .lazy(() => resourceMetadataResponseModelAnonymousAccessLevelOverride)
      .optional(),
  ),
  roleToGroupIds: core.serialization.property(
    'role_to_group_ids',
    core.serialization.record(
      core.serialization.string(),
      core.serialization.list(core.serialization.string()),
    ),
  ),
  shareOptions: core.serialization.property(
    'share_options',
    core.serialization.list(core.serialization.lazy(() => shareOptionResponseModel)),
  ),
});
export const resourceMetadataResponseModelResponse = resourceMetadataResponseModel;
export const resourceMetadataResponseModelRequest = resourceMetadataResponseModel;
