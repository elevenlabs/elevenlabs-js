import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addWorkspaceInviteResponseModelRequest,
  addWorkspaceInviteResponseModelResponse,
} from '../../api/types/AddWorkspaceInviteResponseModel';

export const AddWorkspaceInviteResponseModel: core.serialization.Schema<
  AddWorkspaceInviteResponseModel.Raw,
  ElevenLabs.AddWorkspaceInviteResponseModel
> = addWorkspaceInviteResponseModelResponse;

export declare namespace AddWorkspaceInviteResponseModel {
  export interface Raw {
    status: string;
  }
}
