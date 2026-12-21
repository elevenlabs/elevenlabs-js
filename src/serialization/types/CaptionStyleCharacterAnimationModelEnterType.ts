import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleCharacterAnimationModelEnterType } from '../../api/types/CaptionStyleCharacterAnimationModelEnterType';

export const CaptionStyleCharacterAnimationModelEnterType: core.serialization.Schema<
  CaptionStyleCharacterAnimationModelEnterType.Raw,
  ElevenLabs.CaptionStyleCharacterAnimationModelEnterType
> = captionStyleCharacterAnimationModelEnterType;

export declare namespace CaptionStyleCharacterAnimationModelEnterType {
  export type Raw = 'none' | 'fade' | 'typewriter';
}
