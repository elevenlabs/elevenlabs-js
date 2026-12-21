import * as core from '../../core';

export const GptImage15RequestAspectRatio = {
  One1: '1:1',
  Three2: '3:2',
  Two3: '2:3',
} as const;

export type GptImage15RequestAspectRatio =
  (typeof GptImage15RequestAspectRatio)[keyof typeof GptImage15RequestAspectRatio];

export const gptImage15RequestAspectRatio: core.serialization.Schema<
  any,
  GptImage15RequestAspectRatio
> = core.serialization.enum_(['1:1', '3:2', '2:3']);
