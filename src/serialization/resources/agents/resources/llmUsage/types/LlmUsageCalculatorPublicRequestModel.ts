import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  llmUsageCalculatorPublicRequestModelRequest,
  llmUsageCalculatorPublicRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/llmUsage/types/LlmUsageCalculatorPublicRequestModel';
import type { LlmServiceTier } from '../../../../../types/LlmServiceTier';

export const LlmUsageCalculatorPublicRequestModel: core.serialization.Schema<
  LlmUsageCalculatorPublicRequestModel.Raw,
  ElevenLabs.agents.llmUsage.LlmUsageCalculatorPublicRequestModel
> = llmUsageCalculatorPublicRequestModelResponse;

export declare namespace LlmUsageCalculatorPublicRequestModel {
  export interface Raw {
    prompt_length: number;
    number_of_pages: number;
    rag_enabled: boolean;
    service_tier?: LlmServiceTier.Raw | null;
  }
}
