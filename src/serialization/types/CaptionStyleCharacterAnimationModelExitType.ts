import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleCharacterAnimationModelExitType } from '../../api/types/CaptionStyleCharacterAnimationModelExitType';

export const CaptionStyleCharacterAnimationModelExitType: core.serialization.Schema<
  CaptionStyleCharacterAnimationModelExitType.Raw,
  ElevenLabs.CaptionStyleCharacterAnimationModelExitType
> = captionStyleCharacterAnimationModelExitType;

export declare namespace CaptionStyleCharacterAnimationModelExitType {
  export type Raw = 'none' | 'fade';
}
