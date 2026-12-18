import * as core from '../../core';

export const GptImage15RequestBackground = {
  Transparent: 'transparent',
  Opaque: 'opaque',
  Auto: 'auto',
} as const;

export type GptImage15RequestBackground =
  (typeof GptImage15RequestBackground)[keyof typeof GptImage15RequestBackground];

export const gptImage15RequestBackground: core.serialization.Schema<
  any,
  GptImage15RequestBackground
> = core.serialization.enum_(['transparent', 'opaque', 'auto']);
