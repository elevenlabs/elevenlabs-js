import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clipAnimationExitEffect } from '../../api/types/ClipAnimationExitEffect';

export const ClipAnimationExitEffect: core.serialization.Schema<
  ClipAnimationExitEffect.Raw,
  ElevenLabs.ClipAnimationExitEffect
> = clipAnimationExitEffect;

export declare namespace ClipAnimationExitEffect {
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
