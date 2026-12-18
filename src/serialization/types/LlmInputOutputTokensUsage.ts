import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmInputOutputTokensUsageRequest,
  llmInputOutputTokensUsageResponse,
} from '../../api/types/LlmInputOutputTokensUsage';
import type { LlmTokensCategoryUsage } from './LlmTokensCategoryUsage';

export const LlmInputOutputTokensUsage: core.serialization.Schema<
  LlmInputOutputTokensUsage.Raw,
  ElevenLabs.LlmInputOutputTokensUsage
> = llmInputOutputTokensUsageResponse;

export declare namespace LlmInputOutputTokensUsage {
  export interface Raw {
    input?: LlmTokensCategoryUsage.Raw | null;
    input_cache_read?: LlmTokensCategoryUsage.Raw | null;
    input_cache_write?: LlmTokensCategoryUsage.Raw | null;
    output_total?: LlmTokensCategoryUsage.Raw | null;
    output_total_reasoning_portion?: LlmTokensCategoryUsage.Raw | null;
  }
}
