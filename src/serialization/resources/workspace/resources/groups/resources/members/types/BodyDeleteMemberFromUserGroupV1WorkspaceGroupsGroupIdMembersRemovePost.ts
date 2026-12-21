import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostRequest,
  bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostResponse,
} from '../../../../../../../../api/resources/workspace/resources/groups/resources/members/types/BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost';

export const BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost: core.serialization.Schema<
  BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost.Raw,
  ElevenLabs.workspace.groups.members.BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost
> = bodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePostResponse;

export declare namespace BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIdMembersRemovePost {
  export interface Raw {
    email: string;
  }
}
