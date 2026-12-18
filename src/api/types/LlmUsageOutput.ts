import * as core from '../../core';
import { LlmInputOutputTokensUsage, llmInputOutputTokensUsage } from './LlmInputOutputTokensUsage';

export interface LlmUsageOutput {
  /** Token usage and USD price per LLM, keyed by model ID and broken down by token category. */
  modelUsage?: Record<string, LlmInputOutputTokensUsage>;
}
/**
 * zurg schema for the LlmUsageOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmUsageOutput: core.serialization.Schema<any, LlmUsageOutput> =
  core.serialization.object({
    modelUsage: core.serialization.property(
      'model_usage',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => llmInputOutputTokensUsage),
        )
        .optional(),
    ),
  });
export const llmUsageOutputResponse = llmUsageOutput;
export const llmUsageOutputRequest = llmUsageOutput;
