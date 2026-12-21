import * as core from '../../core';

export const GptImage26SunburstRequestBackground = {
  Transparent: 'transparent',
  Opaque: 'opaque',
  Auto: 'auto',
} as const;

export type GptImage26SunburstRequestBackground =
  (typeof GptImage26SunburstRequestBackground)[keyof typeof GptImage26SunburstRequestBackground];

export const gptImage26SunburstRequestBackground: core.serialization.Schema<
  any,
  GptImage26SunburstRequestBackground
> = core.serialization.enum_(['transparent', 'opaque', 'auto']);
