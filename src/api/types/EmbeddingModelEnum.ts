import * as core from '../../core';

export const EmbeddingModelEnum = {
  E5Mistral7BInstruct: 'e5_mistral_7b_instruct',
  MultilingualE5LargeInstruct: 'multilingual_e5_large_instruct',
} as const;

export type EmbeddingModelEnum = (typeof EmbeddingModelEnum)[keyof typeof EmbeddingModelEnum];

export const embeddingModelEnum: core.serialization.Schema<any, EmbeddingModelEnum> =
  core.serialization.enum_(['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct']);
