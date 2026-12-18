import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleModelTextTransform } from '../../api/types/CaptionStyleModelTextTransform';

export const CaptionStyleModelTextTransform: core.serialization.Schema<
  CaptionStyleModelTextTransform.Raw,
  ElevenLabs.CaptionStyleModelTextTransform
> = captionStyleModelTextTransform;

export declare namespace CaptionStyleModelTextTransform {
  export type Raw = 'none' | 'uppercase';
}
