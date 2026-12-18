import * as core from '../../../../../../core';
import {
  WorkspaceResourceType,
  workspaceResourceType,
} from '../../../../../types/WorkspaceResourceType';

export interface BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost {
  /** Resource types that can be shared in the workspace. The name always need to match the collection names */
  resourceType: WorkspaceResourceType;
  /** The email of the user or service account. */
  userEmail?: string;
  /** The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key. */
  groupId?: string;
  /** The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts. */
  workspaceApiKeyId?: string;
}
/**
 * zurg schema for the BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost: core.serialization.Schema<
  any,
  BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost
> = core.serialization.object({
  resourceType: core.serialization.property(
    'resource_type',
    core.serialization.lazy(() => workspaceResourceType),
  ),
  userEmail: core.serialization.property('user_email', core.serialization.string().optional()),
  groupId: core.serialization.property('group_id', core.serialization.string().optional()),
  workspaceApiKeyId: core.serialization.property(
    'workspace_api_key_id',
    core.serialization.string().optional(),
  ),
});
export const bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse =
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost;
export const bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest =
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost;
