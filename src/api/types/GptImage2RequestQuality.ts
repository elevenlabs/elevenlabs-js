import * as core from '../../core';

export const GptImage2RequestQuality = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type GptImage2RequestQuality =
  (typeof GptImage2RequestQuality)[keyof typeof GptImage2RequestQuality];

export const gptImage2RequestQuality: core.serialization.Schema<any, GptImage2RequestQuality> =
  core.serialization.enum_(['low', 'medium', 'high']);
