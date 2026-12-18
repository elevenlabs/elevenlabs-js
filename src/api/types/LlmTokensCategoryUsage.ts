import * as core from '../../core';

export interface LlmTokensCategoryUsage {
  /** Number of tokens in this category. */
  tokens?: number;
  /** Price of these tokens in USD. */
  price?: number;
}
/**
 * zurg schema for the LlmTokensCategoryUsage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmTokensCategoryUsage: core.serialization.Schema<any, LlmTokensCategoryUsage> =
  core.serialization.object({
    tokens: core.serialization.number().optional(),
    price: core.serialization.number().optional(),
  });
export const llmTokensCategoryUsageResponse = llmTokensCategoryUsage;
export const llmTokensCategoryUsageRequest = llmTokensCategoryUsage;
