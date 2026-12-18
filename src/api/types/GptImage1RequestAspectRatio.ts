import * as core from '../../core';

export const GptImage1RequestAspectRatio = {
  One1: '1:1',
  Three2: '3:2',
  Two3: '2:3',
} as const;

export type GptImage1RequestAspectRatio =
  (typeof GptImage1RequestAspectRatio)[keyof typeof GptImage1RequestAspectRatio];

export const gptImage1RequestAspectRatio: core.serialization.Schema<
  any,
  GptImage1RequestAspectRatio
> = core.serialization.enum_(['1:1', '3:2', '2:3']);
