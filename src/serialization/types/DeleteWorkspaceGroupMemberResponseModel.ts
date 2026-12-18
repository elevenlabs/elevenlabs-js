import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteWorkspaceGroupMemberResponseModelRequest,
  deleteWorkspaceGroupMemberResponseModelResponse,
} from '../../api/types/DeleteWorkspaceGroupMemberResponseModel';

export const DeleteWorkspaceGroupMemberResponseModel: core.serialization.Schema<
  DeleteWorkspaceGroupMemberResponseModel.Raw,
  ElevenLabs.DeleteWorkspaceGroupMemberResponseModel
> = deleteWorkspaceGroupMemberResponseModelResponse;

export declare namespace DeleteWorkspaceGroupMemberResponseModel {
  export interface Raw {
    status: string;
  }
}
