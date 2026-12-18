import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage2RequestResolution } from '../../api/types/GptImage2RequestResolution';

export const GptImage2RequestResolution: core.serialization.Schema<
  GptImage2RequestResolution.Raw,
  ElevenLabs.GptImage2RequestResolution
> = gptImage2RequestResolution;

export declare namespace GptImage2RequestResolution {
  export type Raw = '1K' | '2K' | '4K';
}
