import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  addMemberToGroupRequestRequest,
  addMemberToGroupRequestResponse,
} from '../../../../../../../../api/resources/workspace/resources/groups/resources/members/types/AddMemberToGroupRequest';

export const AddMemberToGroupRequest: core.serialization.Schema<
  AddMemberToGroupRequest.Raw,
  ElevenLabs.workspace.groups.members.AddMemberToGroupRequest
> = addMemberToGroupRequestResponse;

export declare namespace AddMemberToGroupRequest {
  export interface Raw {
    email: string;
  }
}
