import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage1RequestBackground } from '../../api/types/GptImage1RequestBackground';

export const GptImage1RequestBackground: core.serialization.Schema<
  GptImage1RequestBackground.Raw,
  ElevenLabs.GptImage1RequestBackground
> = gptImage1RequestBackground;

export declare namespace GptImage1RequestBackground {
  export type Raw = 'transparent' | 'opaque' | 'auto';
}
