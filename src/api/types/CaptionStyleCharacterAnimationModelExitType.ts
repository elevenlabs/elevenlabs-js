import * as core from '../../core';

export const CaptionStyleCharacterAnimationModelExitType = {
  None: 'none',
  Fade: 'fade',
} as const;

export type CaptionStyleCharacterAnimationModelExitType =
  (typeof CaptionStyleCharacterAnimationModelExitType)[keyof typeof CaptionStyleCharacterAnimationModelExitType];

export const captionStyleCharacterAnimationModelExitType: core.serialization.Schema<
  any,
  CaptionStyleCharacterAnimationModelExitType
> = core.serialization.enum_(['none', 'fade']);
