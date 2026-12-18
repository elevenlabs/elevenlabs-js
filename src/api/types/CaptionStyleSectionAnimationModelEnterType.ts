import * as core from '../../core';

export const CaptionStyleSectionAnimationModelEnterType = {
  None: 'none',
  Fade: 'fade',
  Scale: 'scale',
  Pop: 'pop',
  SlideUp: 'slide_up',
  SlideDown: 'slide_down',
  Slam: 'slam',
  ScaleDown: 'scale_down',
  SlideIn: 'slide_in',
} as const;

export type CaptionStyleSectionAnimationModelEnterType =
  (typeof CaptionStyleSectionAnimationModelEnterType)[keyof typeof CaptionStyleSectionAnimationModelEnterType];

export const captionStyleSectionAnimationModelEnterType: core.serialization.Schema<
  any,
  CaptionStyleSectionAnimationModelEnterType
> = core.serialization.enum_([
  'none',
  'fade',
  'scale',
  'pop',
  'slide_up',
  'slide_down',
  'slam',
  'scale_down',
  'slide_in',
]);
