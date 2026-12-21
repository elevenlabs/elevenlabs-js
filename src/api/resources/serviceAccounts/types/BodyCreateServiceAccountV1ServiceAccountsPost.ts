import * as core from '../../../../core';
import {
  DefaultSharingGroupConfig,
  defaultSharingGroupConfig,
} from '../../../types/DefaultSharingGroupConfig';

export interface BodyCreateServiceAccountV1ServiceAccountsPost {
  name: string;
  /** List of groups with their permission levels to share with by default. Each entry should specify a group_id and a permission_level (admin, editor, or viewer). */
  defaultSharingGroups?: DefaultSharingGroupConfig[];
}
/**
 * zurg schema for the BodyCreateServiceAccountV1ServiceAccountsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateServiceAccountV1ServiceAccountsPost: core.serialization.Schema<
  any,
  BodyCreateServiceAccountV1ServiceAccountsPost
> = core.serialization.object({
  name: core.serialization.string(),
  defaultSharingGroups: core.serialization.property(
    'default_sharing_groups',
    core.serialization.list(core.serialization.lazy(() => defaultSharingGroupConfig)).optional(),
  ),
});
export const bodyCreateServiceAccountV1ServiceAccountsPostResponse =
  bodyCreateServiceAccountV1ServiceAccountsPost;
export const bodyCreateServiceAccountV1ServiceAccountsPostRequest =
  bodyCreateServiceAccountV1ServiceAccountsPost;
