import * as core from '../../core';

export const GptImage26SunburstRequestResolution = {
  OneK: '1K',
  TwoK: '2K',
  FourK: '4K',
} as const;

export type GptImage26SunburstRequestResolution =
  (typeof GptImage26SunburstRequestResolution)[keyof typeof GptImage26SunburstRequestResolution];

export const gptImage26SunburstRequestResolution: core.serialization.Schema<
  any,
  GptImage26SunburstRequestResolution
> = core.serialization.enum_(['1K', '2K', '4K']);
