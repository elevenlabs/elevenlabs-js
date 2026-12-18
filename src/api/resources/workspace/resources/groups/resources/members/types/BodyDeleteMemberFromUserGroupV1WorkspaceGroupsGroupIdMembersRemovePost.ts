import * as core from '../../../../../../../../core';

export interface BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost {
  /** The email of the target workspace member. */
  email: string;
}
/**
 * zurg schema for the BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost: core.serialization.Schema<
  any,
  BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost
> = core.serialization.object({
  email: core.serialization.string(),
});
export const bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostResponse =
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost;
export const bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest =
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost;
