import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleWordAnimationModelEnterType } from '../../api/types/CaptionStyleWordAnimationModelEnterType';

export const CaptionStyleWordAnimationModelEnterType: core.serialization.Schema<
  CaptionStyleWordAnimationModelEnterType.Raw,
  ElevenLabs.CaptionStyleWordAnimationModelEnterType
> = captionStyleWordAnimationModelEnterType;

export declare namespace CaptionStyleWordAnimationModelEnterType {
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
