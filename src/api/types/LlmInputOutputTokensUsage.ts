import * as core from '../../core';
import { LlmTokensCategoryUsage, llmTokensCategoryUsage } from './LlmTokensCategoryUsage';

export interface LlmInputOutputTokensUsage {
  input?: LlmTokensCategoryUsage;
  inputCacheRead?: LlmTokensCategoryUsage;
  inputCacheWrite?: LlmTokensCategoryUsage;
  outputTotal?: LlmTokensCategoryUsage;
  outputTotalReasoningPortion?: LlmTokensCategoryUsage;
}
/**
 * zurg schema for the LlmInputOutputTokensUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmInputOutputTokensUsage: core.serialization.Schema<any, LlmInputOutputTokensUsage> =
  core.serialization.object({
    input: core.serialization.lazy(() => llmTokensCategoryUsage).optional(),
    inputCacheRead: core.serialization.property(
      'input_cache_read',
      core.serialization.lazy(() => llmTokensCategoryUsage).optional(),
    ),
    inputCacheWrite: core.serialization.property(
      'input_cache_write',
      core.serialization.lazy(() => llmTokensCategoryUsage).optional(),
    ),
    outputTotal: core.serialization.property(
      'output_total',
      core.serialization.lazy(() => llmTokensCategoryUsage).optional(),
    ),
    outputTotalReasoningPortion: core.serialization.property(
      'output_total_reasoning_portion',
      core.serialization.lazy(() => llmTokensCategoryUsage).optional(),
    ),
  });
export const llmInputOutputTokensUsageResponse = llmInputOutputTokensUsage;
export const llmInputOutputTokensUsageRequest = llmInputOutputTokensUsage;
