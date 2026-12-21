import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleModelTextWeight } from '../../api/types/CaptionStyleModelTextWeight';

export const CaptionStyleModelTextWeight: core.serialization.Schema<
  CaptionStyleModelTextWeight.Raw,
  ElevenLabs.CaptionStyleModelTextWeight
> = captionStyleModelTextWeight;

export declare namespace CaptionStyleModelTextWeight {
  export type Raw = 'normal' | 'bold' | '900';
}
