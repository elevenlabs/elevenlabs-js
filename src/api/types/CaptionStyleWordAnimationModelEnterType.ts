import * as core from '../../core';

export const CaptionStyleWordAnimationModelEnterType = {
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

export type CaptionStyleWordAnimationModelEnterType =
  (typeof CaptionStyleWordAnimationModelEnterType)[keyof typeof CaptionStyleWordAnimationModelEnterType];

export const captionStyleWordAnimationModelEnterType: core.serialization.Schema<
  any,
  CaptionStyleWordAnimationModelEnterType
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
