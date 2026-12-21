import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmUsageOutputRequest, llmUsageOutputResponse } from '../../api/types/LlmUsageOutput';
import type { LlmInputOutputTokensUsage } from './LlmInputOutputTokensUsage';

export const LlmUsageOutput: core.serialization.Schema<
  LlmUsageOutput.Raw,
  ElevenLabs.LlmUsageOutput
> = llmUsageOutputResponse;

export declare namespace LlmUsageOutput {
  export interface Raw {
    model_usage?: Record<string, LlmInputOutputTokensUsage.Raw> | null;
  }
}
