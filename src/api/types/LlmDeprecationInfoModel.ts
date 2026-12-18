import * as core from '../../core';
import { Llm, llm } from './Llm';
import { LlmDeprecationConfigModel, llmDeprecationConfigModel } from './LlmDeprecationConfigModel';

export interface LlmDeprecationInfoModel {
  llm: Llm;
  /** Whether this model is currently deprecated. True if the model is immediately deprecated or within the warning period. */
  isDeprecated: boolean;
  /** Whether this model is currently in the warning period before deprecation. */
  isInWarningPeriod?: boolean;
  /** Whether traffic is currently being progressively routed to the replacement model. */
  isInFallbackPeriod?: boolean;
  /** Current percentage of traffic being routed to the replacement model (0-100). */
  fallbackPercentage?: number;
  /** The date when the model provider will deprecate this model. Null for immediately deprecated models. */
  providerDeprecationDate?: Date;
  /** The model that replaces this deprecated model. Traffic will be automatically routed to this model. */
  replacementModel?: Llm;
  /** Custom deprecation timing configuration for this model. Null if using the default configuration. */
  deprecationConfig?: LlmDeprecationConfigModel;
}
/**
 * zurg schema for the LlmDeprecationInfoModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmDeprecationInfoModel: core.serialization.Schema<any, LlmDeprecationInfoModel> =
  core.serialization.object({
    llm: core.serialization.lazy(() => llm),
    isDeprecated: core.serialization.property('is_deprecated', core.serialization.boolean()),
    isInWarningPeriod: core.serialization.property(
      'is_in_warning_period',
      core.serialization.boolean().optional(),
    ),
    isInFallbackPeriod: core.serialization.property(
      'is_in_fallback_period',
      core.serialization.boolean().optional(),
    ),
    fallbackPercentage: core.serialization.property(
      'fallback_percentage',
      core.serialization.number().optional(),
    ),
    providerDeprecationDate: core.serialization.property(
      'provider_deprecation_date',
      core.serialization.date().optional(),
    ),
    replacementModel: core.serialization.property(
      'replacement_model',
      core.serialization.lazy(() => llm).optional(),
    ),
    deprecationConfig: core.serialization.property(
      'deprecation_config',
      core.serialization.lazy(() => llmDeprecationConfigModel).optional(),
    ),
  });
export const llmDeprecationInfoModelResponse = llmDeprecationInfoModel;
export const llmDeprecationInfoModelRequest = llmDeprecationInfoModel;
