import * as core from '../../core';

export const GptImage1RequestModelId = {
  GptImage1: 'gpt-image-1',
} as const;

export type GptImage1RequestModelId =
  (typeof GptImage1RequestModelId)[keyof typeof GptImage1RequestModelId];

export const gptImage1RequestModelId: core.serialization.Schema<any, GptImage1RequestModelId> =
  core.serialization.stringLiteral('gpt-image-1');
