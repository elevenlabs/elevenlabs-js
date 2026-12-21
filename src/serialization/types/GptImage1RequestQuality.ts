import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage1RequestQuality } from '../../api/types/GptImage1RequestQuality';

export const GptImage1RequestQuality: core.serialization.Schema<
  GptImage1RequestQuality.Raw,
  ElevenLabs.GptImage1RequestQuality
> = gptImage1RequestQuality;

export declare namespace GptImage1RequestQuality {
  export type Raw = 'low' | 'medium' | 'high';
}
