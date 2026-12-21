import * as core from '../../core';

export const GptImage25SunburstRequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Xhigh: 'xhigh',
  Max: 'max',
} as const;

export type GptImage25SunburstRequestQuality =
  (typeof GptImage25SunburstRequestQuality)[keyof typeof GptImage25SunburstRequestQuality];

export const gptImage25SunburstRequestQuality: core.serialization.Schema<
  any,
  GptImage25SunburstRequestQuality
> = core.serialization.enum_(['low', 'medium', 'high', 'xhigh', 'max']);
