import * as core from '../../core';

export const GptImage15RequestModelId = {
  GptImage15: 'gpt-image-1.5',
} as const;

export type GptImage15RequestModelId =
  (typeof GptImage15RequestModelId)[keyof typeof GptImage15RequestModelId];

export const gptImage15RequestModelId: core.serialization.Schema<any, GptImage15RequestModelId> =
  core.serialization.stringLiteral('gpt-image-1.5');
