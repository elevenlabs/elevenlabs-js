import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26FlareRequestResolution } from '../../api/types/GptImage26FlareRequestResolution';

export const GptImage26FlareRequestResolution: core.serialization.Schema<
  GptImage26FlareRequestResolution.Raw,
  ElevenLabs.GptImage26FlareRequestResolution
> = gptImage26FlareRequestResolution;

export declare namespace GptImage26FlareRequestResolution {
  export type Raw = '1K' | '2K' | '4K';
}
