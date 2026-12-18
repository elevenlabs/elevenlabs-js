import * as core from '../../core';

export const CaptionStyleModelTextAlign = {
  Start: 'start',
  Center: 'center',
  End: 'end',
} as const;

export type CaptionStyleModelTextAlign =
  (typeof CaptionStyleModelTextAlign)[keyof typeof CaptionStyleModelTextAlign];

export const captionStyleModelTextAlign: core.serialization.Schema<
  any,
  CaptionStyleModelTextAlign
> = core.serialization.enum_(['start', 'center', 'end']);
