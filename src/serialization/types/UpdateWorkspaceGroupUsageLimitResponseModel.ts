import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateWorkspaceGroupUsageLimitResponseModelRequest,
  updateWorkspaceGroupUsageLimitResponseModelResponse,
} from '../../api/types/UpdateWorkspaceGroupUsageLimitResponseModel';

export const UpdateWorkspaceGroupUsageLimitResponseModel: core.serialization.Schema<
  UpdateWorkspaceGroupUsageLimitResponseModel.Raw,
  ElevenLabs.UpdateWorkspaceGroupUsageLimitResponseModel
> = updateWorkspaceGroupUsageLimitResponseModelResponse;

export declare namespace UpdateWorkspaceGroupUsageLimitResponseModel {
  export interface Raw {
    status: string;
  }
}
