import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleWordAnimationModelExitType } from '../../api/types/CaptionStyleWordAnimationModelExitType';

export const CaptionStyleWordAnimationModelExitType: core.serialization.Schema<
  CaptionStyleWordAnimationModelExitType.Raw,
  ElevenLabs.CaptionStyleWordAnimationModelExitType
> = captionStyleWordAnimationModelExitType;

export declare namespace CaptionStyleWordAnimationModelExitType {
  export type Raw =
    | 'none'
    | 'fade'
    | 'scale'
    | 'pop'
    | 'slide_up'
    | 'slide_down'
    | 'slam'
    | 'scale_down'
    | 'slide_in';
}
