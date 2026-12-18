import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmUsageCalculatorResponseModelRequest,
  llmUsageCalculatorResponseModelResponse,
} from '../../api/types/LlmUsageCalculatorResponseModel';
import type { LlmUsageCalculatorLlmResponseModel } from './LlmUsageCalculatorLlmResponseModel';

export const LlmUsageCalculatorResponseModel: core.serialization.Schema<
  LlmUsageCalculatorResponseModel.Raw,
  ElevenLabs.LlmUsageCalculatorResponseModel
> = llmUsageCalculatorResponseModelResponse;

export declare namespace LlmUsageCalculatorResponseModel {
  export interface Raw {
    llm_prices: LlmUsageCalculatorLlmResponseModel.Raw[];
  }
}
