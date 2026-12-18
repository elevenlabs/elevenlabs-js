import * as core from '../../core';

export const GptImage26FlareRequestResolution = {
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type GptImage26FlareRequestResolution =
  (typeof GptImage26FlareRequestResolution)[keyof typeof GptImage26FlareRequestResolution];

export const gptImage26FlareRequestResolution: core.serialization.Schema<
  any,
  GptImage26FlareRequestResolution
> = core.serialization.enum_(['1K', '2K', '4K']);
