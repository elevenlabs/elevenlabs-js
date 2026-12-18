import * as core from '../../core';

export const GptImage15RequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type GptImage15RequestQuality =
  (typeof GptImage15RequestQuality)[keyof typeof GptImage15RequestQuality];

export const gptImage15RequestQuality: core.serialization.Schema<any, GptImage15RequestQuality> =
  core.serialization.enum_(['low', 'medium', 'high']);
