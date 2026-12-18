import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmUsageInputRequest, llmUsageInputResponse } from '../../api/types/LlmUsageInput';
import type { LlmInputOutputTokensUsage } from './LlmInputOutputTokensUsage';

export const LlmUsageInput: core.serialization.Schema<LlmUsageInput.Raw, ElevenLabs.LlmUsageInput> =
  llmUsageInputResponse;

export declare namespace LlmUsageInput {
  export interface Raw {
    model_usage?: Record<string, LlmInputOutputTokensUsage.Raw> | null;
  }
}
