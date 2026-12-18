import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleModelTextStyle } from '../../api/types/CaptionStyleModelTextStyle';

export const CaptionStyleModelTextStyle: core.serialization.Schema<
  CaptionStyleModelTextStyle.Raw,
  ElevenLabs.CaptionStyleModelTextStyle
> = captionStyleModelTextStyle;

export declare namespace CaptionStyleModelTextStyle {
  export type Raw = 'normal' | 'italic';
}
