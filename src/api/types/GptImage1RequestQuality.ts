import * as core from '../../core';

export const GptImage1RequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type GptImage1RequestQuality =
  (typeof GptImage1RequestQuality)[keyof typeof GptImage1RequestQuality];

export const gptImage1RequestQuality: core.serialization.Schema<any, GptImage1RequestQuality> =
  core.serialization.enum_(['low', 'medium', 'high']);
