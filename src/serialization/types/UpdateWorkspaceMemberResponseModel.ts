import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateWorkspaceMemberResponseModelRequest,
  updateWorkspaceMemberResponseModelResponse,
} from '../../api/types/UpdateWorkspaceMemberResponseModel';

export const UpdateWorkspaceMemberResponseModel: core.serialization.Schema<
  UpdateWorkspaceMemberResponseModel.Raw,
  ElevenLabs.UpdateWorkspaceMemberResponseModel
> = updateWorkspaceMemberResponseModelResponse;

export declare namespace UpdateWorkspaceMemberResponseModel {
  export interface Raw {
    status: string;
  }
}
