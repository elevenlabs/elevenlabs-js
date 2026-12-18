import * as core from '../../core';

export const ClipAnimationEnterEffect = {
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

export type ClipAnimationEnterEffect =
  (typeof ClipAnimationEnterEffect)[keyof typeof ClipAnimationEnterEffect];

export const clipAnimationEnterEffect: core.serialization.Schema<any, ClipAnimationEnterEffect> =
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
