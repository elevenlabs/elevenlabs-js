import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmInfoModelRequest, llmInfoModelResponse } from '../../api/types/LlmInfoModel';
import type { Llm } from './Llm';
import type { LlmDeprecationInfoModel } from './LlmDeprecationInfoModel';
import type { LlmReasoningEffort } from './LlmReasoningEffort';
import type { LlmServiceTier } from './LlmServiceTier';
import type { RegionalProcessingSurchargeInfo } from './RegionalProcessingSurchargeInfo';

export const LlmInfoModel: core.serialization.Schema<LlmInfoModel.Raw, ElevenLabs.LlmInfoModel> =
  llmInfoModelResponse;

export declare namespace LlmInfoModel {
  export interface Raw {
    llm: Llm.Raw;
    is_checkpoint: boolean;
    max_tokens_limit: number;
    max_context_limit: number;
    supports_image_input: boolean;
    supports_document_input: boolean;
    supports_parallel_tool_calls: boolean;
    available_reasoning_efforts?: LlmReasoningEffort.Raw[] | null;
    available_service_tiers: LlmServiceTier.Raw[];
    deprecation_info?: LlmDeprecationInfoModel.Raw | null;
    regional_processing_surcharge?: RegionalProcessingSurchargeInfo.Raw | null;
  }
}
