import * as core from '../../core';

export const CaptionStyleSectionAnimationModelExitType = {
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

export type CaptionStyleSectionAnimationModelExitType =
  (typeof CaptionStyleSectionAnimationModelExitType)[keyof typeof CaptionStyleSectionAnimationModelExitType];

export const captionStyleSectionAnimationModelExitType: core.serialization.Schema<
  any,
  CaptionStyleSectionAnimationModelExitType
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
