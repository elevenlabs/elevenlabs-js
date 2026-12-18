import * as core from '../../core';

export const CaptionStyleModelTextStyle = {
  Normal: 'normal',
  Italic: 'italic',
} as const;

export type CaptionStyleModelTextStyle =
  (typeof CaptionStyleModelTextStyle)[keyof typeof CaptionStyleModelTextStyle];

export const captionStyleModelTextStyle: core.serialization.Schema<
  any,
  CaptionStyleModelTextStyle
> = core.serialization.enum_(['normal', 'italic']);
