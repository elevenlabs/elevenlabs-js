import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleModelTextBlendMode } from '../../api/types/CaptionStyleModelTextBlendMode';

export const CaptionStyleModelTextBlendMode: core.serialization.Schema<
  CaptionStyleModelTextBlendMode.Raw,
  ElevenLabs.CaptionStyleModelTextBlendMode
> = captionStyleModelTextBlendMode;

export declare namespace CaptionStyleModelTextBlendMode {
  export type Raw = 'normal' | 'difference' | 'multiply';
}
