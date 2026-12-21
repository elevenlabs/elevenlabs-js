import * as core from '../../core';

export const GptImage25FlareRequestBackground = {
  Transparent: 'transparent',
  Opaque: 'opaque',
  Auto: 'auto',
} as const;

export type GptImage25FlareRequestBackground =
  (typeof GptImage25FlareRequestBackground)[keyof typeof GptImage25FlareRequestBackground];

export const gptImage25FlareRequestBackground: core.serialization.Schema<
  any,
  GptImage25FlareRequestBackground
> = core.serialization.enum_(['transparent', 'opaque', 'auto']);
