import * as core from '../../core';

export const GptImage26FlareRequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Xhigh: 'xhigh',
  Max: 'max',
} as const;

export type GptImage26FlareRequestQuality =
  (typeof GptImage26FlareRequestQuality)[keyof typeof GptImage26FlareRequestQuality];

export const gptImage26FlareRequestQuality: core.serialization.Schema<
  any,
  GptImage26FlareRequestQuality
> = core.serialization.enum_(['low', 'medium', 'high', 'xhigh', 'max']);
