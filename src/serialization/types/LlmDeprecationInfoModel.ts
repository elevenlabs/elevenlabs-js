import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmDeprecationInfoModelRequest,
  llmDeprecationInfoModelResponse,
} from '../../api/types/LlmDeprecationInfoModel';
import type { Llm } from './Llm';
import type { LlmDeprecationConfigModel } from './LlmDeprecationConfigModel';

export const LlmDeprecationInfoModel: core.serialization.Schema<
  LlmDeprecationInfoModel.Raw,
  ElevenLabs.LlmDeprecationInfoModel
> = llmDeprecationInfoModelResponse;

export declare namespace LlmDeprecationInfoModel {
  export interface Raw {
    llm: Llm.Raw;
    is_deprecated: boolean;
    is_in_warning_period?: boolean | null;
    is_in_fallback_period?: boolean | null;
    fallback_percentage?: number | null;
    provider_deprecation_date?: string | null;
    replacement_model?: Llm.Raw | null;
    deprecation_config?: LlmDeprecationConfigModel.Raw | null;
  }
}
