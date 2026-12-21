import * as core from '../../core';
import { LlmCategoryUsage, llmCategoryUsage } from './LlmCategoryUsage';
import { PlatformUsage, platformUsage } from './PlatformUsage';
import { ConversationTtsUsageModel, conversationTtsUsageModel } from './ConversationTtsUsageModel';
import { ConversationAsrUsageModel, conversationAsrUsageModel } from './ConversationAsrUsageModel';
import { AnalysisCharging, analysisCharging } from './AnalysisCharging';

export interface ConversationChargingCommonModel {
  devDiscount?: boolean;
  isBurst?: boolean;
  tier?: string;
  /** LLM usage of a conversation, split by whether the generated response reached the user. */
  llmUsage?: LlmCategoryUsage;
  /** Total LLM price in USD. Equals the sum of the prices in `llm_usage.initiated_generation`. */
  llmPrice?: number;
  /** Credits charged for LLM usage. */
  llmCharge?: number;
  callCharge?: number;
  platformCharge?: number;
  /** Per-category breakdown of ``platform_charge`` (the analogue of ``llm_usage``). */
  platformUsage?: PlatformUsage;
  platformPrice?: number;
  freeMinutesConsumed?: number;
  freeLlmDollarsConsumed?: number;
  ttsUsage?: ConversationTtsUsageModel;
  asrUsage?: ConversationAsrUsageModel;
  analysis?: AnalysisCharging;
  /** Credits charged as the voice owner fee for the custom rate voices this conversation used. It is not included in `cost`. */
  voiceSurchargeCharge?: number;
}
/**
 * zurg schema for the ConversationChargingCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationChargingCommonModel: core.serialization.Schema<
  any,
  ConversationChargingCommonModel
> = core.serialization.object({
  devDiscount: core.serialization.property('dev_discount', core.serialization.boolean().optional()),
  isBurst: core.serialization.property('is_burst', core.serialization.boolean().optional()),
  tier: core.serialization.string().optional(),
  llmUsage: core.serialization.property(
    'llm_usage',
    core.serialization.lazy(() => llmCategoryUsage).optional(),
  ),
  llmPrice: core.serialization.property('llm_price', core.serialization.number().optional()),
  llmCharge: core.serialization.property('llm_charge', core.serialization.number().optional()),
  callCharge: core.serialization.property('call_charge', core.serialization.number().optional()),
  platformCharge: core.serialization.property(
    'platform_charge',
    core.serialization.number().optional(),
  ),
  platformUsage: core.serialization.property(
    'platform_usage',
    core.serialization.lazy(() => platformUsage).optional(),
  ),
  platformPrice: core.serialization.property(
    'platform_price',
    core.serialization.number().optional(),
  ),
  freeMinutesConsumed: core.serialization.property(
    'free_minutes_consumed',
    core.serialization.number().optional(),
  ),
  freeLlmDollarsConsumed: core.serialization.property(
    'free_llm_dollars_consumed',
    core.serialization.number().optional(),
  ),
  ttsUsage: core.serialization.property(
    'tts_usage',
    core.serialization.lazy(() => conversationTtsUsageModel).optional(),
  ),
  asrUsage: core.serialization.property(
    'asr_usage',
    core.serialization.lazy(() => conversationAsrUsageModel).optional(),
  ),
  analysis: core.serialization.lazy(() => analysisCharging).optional(),
  voiceSurchargeCharge: core.serialization.property(
    'voice_surcharge_charge',
    core.serialization.number().optional(),
  ),
});
export const conversationChargingCommonModelResponse = conversationChargingCommonModel;
export const conversationChargingCommonModelRequest = conversationChargingCommonModel;
