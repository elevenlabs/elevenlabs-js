import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmChargeType } from '../../api/types/LlmChargeType';

export const LlmChargeType: core.serialization.Schema<LlmChargeType.Raw, ElevenLabs.LlmChargeType> =
  llmChargeType;

export declare namespace LlmChargeType {
  export type Raw =
    | 'llm_input_tokens'
    | 'llm_output_tokens'
    | 'llm_input_cache_read_tokens'
    | 'llm_input_cache_write_tokens';
}
