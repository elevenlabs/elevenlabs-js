import * as core from '../../core';

export const CaptionStyleCharacterAnimationModelEnterType = {
  None: 'none',
  Fade: 'fade',
  Typewriter: 'typewriter',
} as const;

export type CaptionStyleCharacterAnimationModelEnterType =
  (typeof CaptionStyleCharacterAnimationModelEnterType)[keyof typeof CaptionStyleCharacterAnimationModelEnterType];

export const captionStyleCharacterAnimationModelEnterType: core.serialization.Schema<
  any,
  CaptionStyleCharacterAnimationModelEnterType
> = core.serialization.enum_(['none', 'fade', 'typewriter']);
