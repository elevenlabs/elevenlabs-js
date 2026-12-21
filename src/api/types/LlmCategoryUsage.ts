import * as core from '../../core';
import { LlmUsageOutput, llmUsageOutput } from './LlmUsageOutput';

/**
 * LLM usage of a conversation, split by whether the generated response reached the user.
 */
export interface LlmCategoryUsage {
  irreversibleGeneration?: LlmUsageOutput;
  initiatedGeneration?: LlmUsageOutput;
}
/**
 * zurg schema for the LlmCategoryUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmCategoryUsage: core.serialization.Schema<any, LlmCategoryUsage> =
  core.serialization.object({
    irreversibleGeneration: core.serialization.property(
      'irreversible_generation',
      core.serialization.lazy(() => llmUsageOutput).optional(),
    ),
    initiatedGeneration: core.serialization.property(
      'initiated_generation',
      core.serialization.lazy(() => llmUsageOutput).optional(),
    ),
  });
export const llmCategoryUsageResponse = llmCategoryUsage;
export const llmCategoryUsageRequest = llmCategoryUsage;
