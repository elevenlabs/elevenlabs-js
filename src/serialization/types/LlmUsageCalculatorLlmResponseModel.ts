import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmUsageCalculatorLlmResponseModelRequest,
  llmUsageCalculatorLlmResponseModelResponse,
} from '../../api/types/LlmUsageCalculatorLlmResponseModel';
import type { Llm } from './Llm';

export const LlmUsageCalculatorLlmResponseModel: core.serialization.Schema<
  LlmUsageCalculatorLlmResponseModel.Raw,
  ElevenLabs.LlmUsageCalculatorLlmResponseModel
> = llmUsageCalculatorLlmResponseModelResponse;

export declare namespace LlmUsageCalculatorLlmResponseModel {
  export interface Raw {
    llm: Llm.Raw;
    price_per_minute: number;
    price_per_message: number;
  }
}
