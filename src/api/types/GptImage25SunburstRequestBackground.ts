import * as core from '../../core';

export const GptImage25SunburstRequestBackground = {
  Transparent: 'transparent',
  Opaque: 'opaque',
  Auto: 'auto',
} as const;

export type GptImage25SunburstRequestBackground =
  (typeof GptImage25SunburstRequestBackground)[keyof typeof GptImage25SunburstRequestBackground];

export const gptImage25SunburstRequestBackground: core.serialization.Schema<
  any,
  GptImage25SunburstRequestBackground
> = core.serialization.enum_(['transparent', 'opaque', 'auto']);
