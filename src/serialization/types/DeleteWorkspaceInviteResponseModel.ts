import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteWorkspaceInviteResponseModelRequest,
  deleteWorkspaceInviteResponseModelResponse,
} from '../../api/types/DeleteWorkspaceInviteResponseModel';

export const DeleteWorkspaceInviteResponseModel: core.serialization.Schema<
  DeleteWorkspaceInviteResponseModel.Raw,
  ElevenLabs.DeleteWorkspaceInviteResponseModel
> = deleteWorkspaceInviteResponseModelResponse;

export declare namespace DeleteWorkspaceInviteResponseModel {
  export interface Raw {
    status: string;
  }
}
