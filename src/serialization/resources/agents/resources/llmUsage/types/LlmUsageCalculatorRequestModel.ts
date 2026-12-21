import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  llmUsageCalculatorRequestModelRequest,
  llmUsageCalculatorRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/llmUsage/types/LlmUsageCalculatorRequestModel';
import type { LlmServiceTier } from '../../../../../types/LlmServiceTier';

export const LlmUsageCalculatorRequestModel: core.serialization.Schema<
  LlmUsageCalculatorRequestModel.Raw,
  ElevenLabs.agents.llmUsage.LlmUsageCalculatorRequestModel
> = llmUsageCalculatorRequestModelResponse;

export declare namespace LlmUsageCalculatorRequestModel {
  export interface Raw {
    prompt_length?: number | null;
    number_of_pages?: number | null;
    rag_enabled?: boolean | null;
    service_tier?: LlmServiceTier.Raw | null;
  }
}
