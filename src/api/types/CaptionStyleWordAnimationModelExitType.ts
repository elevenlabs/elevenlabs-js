import * as core from '../../core';

export const CaptionStyleWordAnimationModelExitType = {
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

export type CaptionStyleWordAnimationModelExitType =
  (typeof CaptionStyleWordAnimationModelExitType)[keyof typeof CaptionStyleWordAnimationModelExitType];

export const captionStyleWordAnimationModelExitType: core.serialization.Schema<
  any,
  CaptionStyleWordAnimationModelExitType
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
