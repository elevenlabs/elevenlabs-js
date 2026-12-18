import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage15RequestQuality } from '../../api/types/GptImage15RequestQuality';

export const GptImage15RequestQuality: core.serialization.Schema<
  GptImage15RequestQuality.Raw,
  ElevenLabs.GptImage15RequestQuality
> = gptImage15RequestQuality;

export declare namespace GptImage15RequestQuality {
  export type Raw = 'low' | 'medium' | 'high';
}
