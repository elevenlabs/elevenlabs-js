import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateMemberUsageLimitResponseModelRequest,
  updateMemberUsageLimitResponseModelResponse,
} from '../../api/types/UpdateMemberUsageLimitResponseModel';

export const UpdateMemberUsageLimitResponseModel: core.serialization.Schema<
  UpdateMemberUsageLimitResponseModel.Raw,
  ElevenLabs.UpdateMemberUsageLimitResponseModel
> = updateMemberUsageLimitResponseModelResponse;

export declare namespace UpdateMemberUsageLimitResponseModel {
  export interface Raw {
    status: string;
  }
}
