import * as core from '../../core';

export const GptImage25FlareRequestModelId = {
  GptImage25Flare: 'gpt-image-2.5-flare',
} as const;

export type GptImage25FlareRequestModelId =
  (typeof GptImage25FlareRequestModelId)[keyof typeof GptImage25FlareRequestModelId];

export const gptImage25FlareRequestModelId: core.serialization.Schema<
  any,
  GptImage25FlareRequestModelId
> = core.serialization.stringLiteral('gpt-image-2.5-flare');
