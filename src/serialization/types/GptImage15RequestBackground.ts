import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage15RequestBackground } from '../../api/types/GptImage15RequestBackground';

export const GptImage15RequestBackground: core.serialization.Schema<
  GptImage15RequestBackground.Raw,
  ElevenLabs.GptImage15RequestBackground
> = gptImage15RequestBackground;

export declare namespace GptImage15RequestBackground {
  export type Raw = 'transparent' | 'opaque' | 'auto';
}
