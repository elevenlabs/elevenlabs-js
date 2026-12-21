import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmListResponseModelRequest,
  llmListResponseModelResponse,
} from '../../api/types/LlmListResponseModel';
import type { LlmDeprecationConfigModel } from './LlmDeprecationConfigModel';
import type { LlmInfoModel } from './LlmInfoModel';

export const LlmListResponseModel: core.serialization.Schema<
  LlmListResponseModel.Raw,
  ElevenLabs.LlmListResponseModel
> = llmListResponseModelResponse;

export declare namespace LlmListResponseModel {
  export interface Raw {
    llms: LlmInfoModel.Raw[];
    default_deprecation_config: LlmDeprecationConfigModel.Raw;
  }
}
