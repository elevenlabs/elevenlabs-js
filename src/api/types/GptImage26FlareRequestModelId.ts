import * as core from '../../core';

export const GptImage26FlareRequestModelId = {
  GptImage26Flare: 'gpt-image-2.6-flare',
} as const;

export type GptImage26FlareRequestModelId =
  (typeof GptImage26FlareRequestModelId)[keyof typeof GptImage26FlareRequestModelId];

export const gptImage26FlareRequestModelId: core.serialization.Schema<
  any,
  GptImage26FlareRequestModelId
> = core.serialization.stringLiteral('gpt-image-2.6-flare');
