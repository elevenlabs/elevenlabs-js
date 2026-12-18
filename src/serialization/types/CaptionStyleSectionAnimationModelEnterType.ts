import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleSectionAnimationModelEnterType } from '../../api/types/CaptionStyleSectionAnimationModelEnterType';

export const CaptionStyleSectionAnimationModelEnterType: core.serialization.Schema<
  CaptionStyleSectionAnimationModelEnterType.Raw,
  ElevenLabs.CaptionStyleSectionAnimationModelEnterType
> = captionStyleSectionAnimationModelEnterType;

export declare namespace CaptionStyleSectionAnimationModelEnterType {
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
