import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clipAnimationEnterEffect } from '../../api/types/ClipAnimationEnterEffect';

export const ClipAnimationEnterEffect: core.serialization.Schema<
  ClipAnimationEnterEffect.Raw,
  ElevenLabs.ClipAnimationEnterEffect
> = clipAnimationEnterEffect;

export declare namespace ClipAnimationEnterEffect {
  export type Raw =
    | 'none'
    | 'fade'
    | 'float'
    | 'gentle_float'
    | 'zoom_in'
    | 'drop'
    | 'slide_left'
    | 'slide_right'
    | 'slide_up'
    | 'slide_down'
    | 'pop'
    | 'bounce'
    | 'spin'
    | 'slide_bounce';
}
