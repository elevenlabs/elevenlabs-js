import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateMemberUsageLimitRequestModelRequest,
  updateMemberUsageLimitRequestModelResponse,
} from '../../../../../../api/resources/workspace/resources/members/types/UpdateMemberUsageLimitRequestModel';

export const UpdateMemberUsageLimitRequestModel: core.serialization.Schema<
  UpdateMemberUsageLimitRequestModel.Raw,
  ElevenLabs.workspace.members.UpdateMemberUsageLimitRequestModel
> = updateMemberUsageLimitRequestModelResponse;

export declare namespace UpdateMemberUsageLimitRequestModel {
  export interface Raw {
    usage_limit: number | null;
  }
}
