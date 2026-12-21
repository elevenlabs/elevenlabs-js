import * as core from '../../core';

export const GptImage26FlareRequestBackground = {
  Transparent: 'transparent',
  Opaque: 'opaque',
  Auto: 'auto',
} as const;

export type GptImage26FlareRequestBackground =
  (typeof GptImage26FlareRequestBackground)[keyof typeof GptImage26FlareRequestBackground];

export const gptImage26FlareRequestBackground: core.serialization.Schema<
  any,
  GptImage26FlareRequestBackground
> = core.serialization.enum_(['transparent', 'opaque', 'auto']);
