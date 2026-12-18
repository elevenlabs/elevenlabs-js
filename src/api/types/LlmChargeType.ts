import * as core from '../../core';

export const LlmChargeType = {
  LlmInputTokens: 'llm_input_tokens',
  LlmOutputTokens: 'llm_output_tokens',
  LlmInputCacheReadTokens: 'llm_input_cache_read_tokens',
  LlmInputCacheWriteTokens: 'llm_input_cache_write_tokens',
} as const;

export type LlmChargeType = (typeof LlmChargeType)[keyof typeof LlmChargeType];

export const llmChargeType: core.serialization.Schema<any, LlmChargeType> =
  core.serialization.enum_([
    'llm_input_tokens',
    'llm_output_tokens',
    'llm_input_cache_read_tokens',
    'llm_input_cache_write_tokens',
  ]);
