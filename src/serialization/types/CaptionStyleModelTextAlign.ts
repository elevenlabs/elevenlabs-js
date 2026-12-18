import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleModelTextAlign } from '../../api/types/CaptionStyleModelTextAlign';

export const CaptionStyleModelTextAlign: core.serialization.Schema<
  CaptionStyleModelTextAlign.Raw,
  ElevenLabs.CaptionStyleModelTextAlign
> = captionStyleModelTextAlign;

export declare namespace CaptionStyleModelTextAlign {
  export type Raw = 'start' | 'center' | 'end';
}
