import * as core from '../../core';

export const GptImage26SunburstRequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Xhigh: 'xhigh',
  Max: 'max',
} as const;

export type GptImage26SunburstRequestQuality =
  (typeof GptImage26SunburstRequestQuality)[keyof typeof GptImage26SunburstRequestQuality];

export const gptImage26SunburstRequestQuality: core.serialization.Schema<
  any,
  GptImage26SunburstRequestQuality
> = core.serialization.enum_(['low', 'medium', 'high', 'xhigh', 'max']);
