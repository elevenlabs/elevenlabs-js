import * as core from '../../core';

export const GptImage2RequestModelId = {
  GptImage2: 'gpt-image-2',
} as const;

export type GptImage2RequestModelId =
  (typeof GptImage2RequestModelId)[keyof typeof GptImage2RequestModelId];

export const gptImage2RequestModelId: core.serialization.Schema<any, GptImage2RequestModelId> =
  core.serialization.stringLiteral('gpt-image-2');
