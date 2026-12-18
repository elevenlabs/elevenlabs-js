import * as core from '../../core';

export const GptImage25SunburstRequestResolution = {
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type GptImage25SunburstRequestResolution =
  (typeof GptImage25SunburstRequestResolution)[keyof typeof GptImage25SunburstRequestResolution];

export const gptImage25SunburstRequestResolution: core.serialization.Schema<
  any,
  GptImage25SunburstRequestResolution
> = core.serialization.enum_(['1K', '2K', '4K']);
