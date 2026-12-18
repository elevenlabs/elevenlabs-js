import * as core from '../../core';

export const CaptionStyleModelTextWeight = {
  Normal: 'normal',
  Bold: 'bold',
  NineHundred: '900',
} as const;

export type CaptionStyleModelTextWeight =
  (typeof CaptionStyleModelTextWeight)[keyof typeof CaptionStyleModelTextWeight];

export const captionStyleModelTextWeight: core.serialization.Schema<
  any,
  CaptionStyleModelTextWeight
> = core.serialization.enum_(['normal', 'bold', '900']);
