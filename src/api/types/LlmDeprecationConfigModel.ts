import * as core from '../../core';

export interface LlmDeprecationConfigModel {
  /** Number of days before the provider deprecation date when warnings start being shown. */
  warningStartDays: number;
  /** Number of days before the provider deprecation date when traffic starts being routed to the replacement model. */
  fallbackStartDays: number;
  /** Number of days before the provider deprecation date when all traffic is routed to the replacement model. */
  fallbackCompleteDays: number;
  /** Percentage of traffic routed to the replacement model when fallback begins. */
  fallbackStartPercentage: number;
  /** Percentage of traffic routed to the replacement model when fallback is complete. */
  fallbackCompletePercentage: number;
}
/**
 * zurg schema for the LlmDeprecationConfigModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmDeprecationConfigModel: core.serialization.Schema<any, LlmDeprecationConfigModel> =
  core.serialization.object({
    warningStartDays: core.serialization.property(
      'warning_start_days',
      core.serialization.number(),
    ),
    fallbackStartDays: core.serialization.property(
      'fallback_start_days',
      core.serialization.number(),
    ),
    fallbackCompleteDays: core.serialization.property(
      'fallback_complete_days',
      core.serialization.number(),
    ),
    fallbackStartPercentage: core.serialization.property(
      'fallback_start_percentage',
      core.serialization.number(),
    ),
    fallbackCompletePercentage: core.serialization.property(
      'fallback_complete_percentage',
      core.serialization.number(),
    ),
  });
export const llmDeprecationConfigModelResponse = llmDeprecationConfigModel;
export const llmDeprecationConfigModelRequest = llmDeprecationConfigModel;
