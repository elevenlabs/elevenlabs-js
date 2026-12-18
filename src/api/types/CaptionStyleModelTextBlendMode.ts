import * as core from '../../core';

export const CaptionStyleModelTextBlendMode = {
  Normal: 'normal',
  Difference: 'difference',
  Multiply: 'multiply',
} as const;

export type CaptionStyleModelTextBlendMode =
  (typeof CaptionStyleModelTextBlendMode)[keyof typeof CaptionStyleModelTextBlendMode];

export const captionStyleModelTextBlendMode: core.serialization.Schema<
  any,
  CaptionStyleModelTextBlendMode
> = core.serialization.enum_(['normal', 'difference', 'multiply']);
