import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addWorkspaceGroupMemberResponseModelRequest,
  addWorkspaceGroupMemberResponseModelResponse,
} from '../../api/types/AddWorkspaceGroupMemberResponseModel';

export const AddWorkspaceGroupMemberResponseModel: core.serialization.Schema<
  AddWorkspaceGroupMemberResponseModel.Raw,
  ElevenLabs.AddWorkspaceGroupMemberResponseModel
> = addWorkspaceGroupMemberResponseModelResponse;

export declare namespace AddWorkspaceGroupMemberResponseModel {
  export interface Raw {
    status: string;
  }
}
