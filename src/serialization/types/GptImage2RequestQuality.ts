import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage2RequestQuality } from '../../api/types/GptImage2RequestQuality';

export const GptImage2RequestQuality: core.serialization.Schema<
  GptImage2RequestQuality.Raw,
  ElevenLabs.GptImage2RequestQuality
> = gptImage2RequestQuality;

export declare namespace GptImage2RequestQuality {
  export type Raw = 'low' | 'medium' | 'high';
}
