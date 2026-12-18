import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleSectionAnimationModelExitType } from '../../api/types/CaptionStyleSectionAnimationModelExitType';

export const CaptionStyleSectionAnimationModelExitType: core.serialization.Schema<
  CaptionStyleSectionAnimationModelExitType.Raw,
  ElevenLabs.CaptionStyleSectionAnimationModelExitType
> = captionStyleSectionAnimationModelExitType;

export declare namespace CaptionStyleSectionAnimationModelExitType {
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
