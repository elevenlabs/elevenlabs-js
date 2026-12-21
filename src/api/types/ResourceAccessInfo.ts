import * as core from '../../core';
import { ResourceAccessInfoRole, resourceAccessInfoRole } from './ResourceAccessInfoRole';
import {
  ResourceAccessInfoAnonymousAccessLevelOverride,
  resourceAccessInfoAnonymousAccessLevelOverride,
} from './ResourceAccessInfoAnonymousAccessLevelOverride';
import {
  ResourceAccessInfoAccessSource,
  resourceAccessInfoAccessSource,
} from './ResourceAccessInfoAccessSource';

export interface ResourceAccessInfo {
  /** Whether the user making the request is the creator of the agent */
  isCreator: boolean;
  /** Name of the agent's creator */
  creatorName: string;
  /** Email of the agent's creator */
  creatorEmail: string;
  /** The role of the user making the request */
  role: ResourceAccessInfoRole;
  /** The access level for anonymous users. If None, the resource is not shared publicly. */
  anonymousAccessLevelOverride?: ResourceAccessInfoAnonymousAccessLevelOverride;
  /** Why the requesting user has access to this resource. 'creator' = caller is the owner. 'explicit' = caller (or one of their workspace groups) is listed in role_to_group_ids beyond the workspace-wide everyone group. 'workspace_default' = the workspace-wide everyone group is listed in role_to_group_ids (every non-anon workspace member, including admins, sees this resource). 'workspace_admin' = caller is a workspace admin and the admin seat is the `only` path to access; reserved for docs nobody else can see. Lets the UI disclose why an admin-bypass viewer sees a doc that wasn't explicitly shared with them. */
  accessSource?: ResourceAccessInfoAccessSource;
}
/**
 * zurg schema for the ResourceAccessInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resourceAccessInfo: core.serialization.Schema<any, ResourceAccessInfo> =
  core.serialization.object({
    isCreator: core.serialization.property('is_creator', core.serialization.boolean()),
    creatorName: core.serialization.property('creator_name', core.serialization.string()),
    creatorEmail: core.serialization.property('creator_email', core.serialization.string()),
    role: core.serialization.lazy(() => resourceAccessInfoRole),
    anonymousAccessLevelOverride: core.serialization.property(
      'anonymous_access_level_override',
      core.serialization.lazy(() => resourceAccessInfoAnonymousAccessLevelOverride).optional(),
    ),
    accessSource: core.serialization.property(
      'access_source',
      core.serialization.lazy(() => resourceAccessInfoAccessSource).optional(),
    ),
  });
export const resourceAccessInfoResponse = resourceAccessInfo;
export const resourceAccessInfoRequest = resourceAccessInfo;
