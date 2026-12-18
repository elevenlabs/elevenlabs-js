import * as core from '../../core';

export const GptImage25FlareRequestResolution = {
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type GptImage25FlareRequestResolution =
  (typeof GptImage25FlareRequestResolution)[keyof typeof GptImage25FlareRequestResolution];

export const gptImage25FlareRequestResolution: core.serialization.Schema<
  any,
  GptImage25FlareRequestResolution
> = core.serialization.enum_(['1K', '2K', '4K']);
