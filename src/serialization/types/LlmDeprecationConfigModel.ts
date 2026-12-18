import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmDeprecationConfigModelRequest,
  llmDeprecationConfigModelResponse,
} from '../../api/types/LlmDeprecationConfigModel';

export const LlmDeprecationConfigModel: core.serialization.Schema<
  LlmDeprecationConfigModel.Raw,
  ElevenLabs.LlmDeprecationConfigModel
> = llmDeprecationConfigModelResponse;

export declare namespace LlmDeprecationConfigModel {
  export interface Raw {
    warning_start_days: number;
    fallback_start_days: number;
    fallback_complete_days: number;
    fallback_start_percentage: number;
    fallback_complete_percentage: number;
  }
}
