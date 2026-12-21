import * as core from '../../core';

export const ClipAnimationExitEffect = {
  None: 'none',
  Fade: 'fade',
  Float: 'float',
  GentleFloat: 'gentle_float',
  ZoomIn: 'zoom_in',
  Drop: 'drop',
  SlideLeft: 'slide_left',
  SlideRight: 'slide_right',
  SlideUp: 'slide_up',
  SlideDown: 'slide_down',
  Pop: 'pop',
  Bounce: 'bounce',
  Spin: 'spin',
  SlideBounce: 'slide_bounce',
} as const;

export type ClipAnimationExitEffect =
  (typeof ClipAnimationExitEffect)[keyof typeof ClipAnimationExitEffect];

export const clipAnimationExitEffect: core.serialization.Schema<any, ClipAnimationExitEffect> =
  core.serialization.enum_([
    'none',
    'fade',
    'float',
    'gentle_float',
    'zoom_in',
    'drop',
    'slide_left',
    'slide_right',
    'slide_up',
    'slide_down',
    'pop',
    'bounce',
    'spin',
    'slide_bounce',
  ]);
