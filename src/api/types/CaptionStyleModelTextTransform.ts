import * as core from '../../core';

export const CaptionStyleModelTextTransform = {
  None: 'none',
  Uppercase: 'uppercase',
} as const;

export type CaptionStyleModelTextTransform =
  (typeof CaptionStyleModelTextTransform)[keyof typeof CaptionStyleModelTextTransform];

export const captionStyleModelTextTransform: core.serialization.Schema<
  any,
  CaptionStyleModelTextTransform
> = core.serialization.enum_(['none', 'uppercase']);
