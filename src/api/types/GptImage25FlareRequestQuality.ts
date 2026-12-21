import * as core from '../../core';

export const GptImage25FlareRequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Xhigh: 'xhigh',
  Max: 'max',
} as const;

export type GptImage25FlareRequestQuality =
  (typeof GptImage25FlareRequestQuality)[keyof typeof GptImage25FlareRequestQuality];

export const gptImage25FlareRequestQuality: core.serialization.Schema<
  any,
  GptImage25FlareRequestQuality
> = core.serialization.enum_(['low', 'medium', 'high', 'xhigh', 'max']);
