import * as core from '../../core';

export const GptImage1RequestBackground = {
  Transparent: 'transparent',
  Opaque: 'opaque',
  Auto: 'auto',
} as const;

export type GptImage1RequestBackground =
  (typeof GptImage1RequestBackground)[keyof typeof GptImage1RequestBackground];

export const gptImage1RequestBackground: core.serialization.Schema<
  any,
  GptImage1RequestBackground
> = core.serialization.enum_(['transparent', 'opaque', 'auto']);
