import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getMemberUsageLimitResponseModelRequest,
  getMemberUsageLimitResponseModelResponse,
} from '../../api/types/GetMemberUsageLimitResponseModel';

export const GetMemberUsageLimitResponseModel: core.serialization.Schema<
  GetMemberUsageLimitResponseModel.Raw,
  ElevenLabs.GetMemberUsageLimitResponseModel
> = getMemberUsageLimitResponseModelResponse;

export declare namespace GetMemberUsageLimitResponseModel {
  export interface Raw {
    usage_limit: number | null;
  }
}
