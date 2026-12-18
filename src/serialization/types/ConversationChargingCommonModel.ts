import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationChargingCommonModelRequest,
  conversationChargingCommonModelResponse,
} from '../../api/types/ConversationChargingCommonModel';
import type { AnalysisCharging } from './AnalysisCharging';
import type { ConversationAsrUsageModel } from './ConversationAsrUsageModel';
import type { ConversationTtsUsageModel } from './ConversationTtsUsageModel';
import type { LlmCategoryUsage } from './LlmCategoryUsage';
import type { PlatformUsage } from './PlatformUsage';

export const ConversationChargingCommonModel: core.serialization.Schema<
  ConversationChargingCommonModel.Raw,
  ElevenLabs.ConversationChargingCommonModel
> = conversationChargingCommonModelResponse;

export declare namespace ConversationChargingCommonModel {
  export interface Raw {
    dev_discount?: boolean | null;
    is_burst?: boolean | null;
    tier?: string | null;
    llm_usage?: LlmCategoryUsage.Raw | null;
    llm_price?: number | null;
    llm_charge?: number | null;
    call_charge?: number | null;
    platform_charge?: number | null;
    platform_usage?: PlatformUsage.Raw | null;
    platform_price?: number | null;
    free_minutes_consumed?: number | null;
    free_llm_dollars_consumed?: number | null;
    tts_usage?: ConversationTtsUsageModel.Raw | null;
    asr_usage?: ConversationAsrUsageModel.Raw | null;
    analysis?: AnalysisCharging.Raw | null;
    voice_surcharge_charge?: number | null;
  }
}
