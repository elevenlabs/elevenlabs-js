import * as core from '../../core';

export const GptImage2RequestResolution = {
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type GptImage2RequestResolution =
  (typeof GptImage2RequestResolution)[keyof typeof GptImage2RequestResolution];

export const gptImage2RequestResolution: core.serialization.Schema<
  any,
  GptImage2RequestResolution
> = core.serialization.enum_(['1K', '2K', '4K']);
