import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25FlareRequestResolution } from '../../api/types/GptImage25FlareRequestResolution';

export const GptImage25FlareRequestResolution: core.serialization.Schema<
  GptImage25FlareRequestResolution.Raw,
  ElevenLabs.GptImage25FlareRequestResolution
> = gptImage25FlareRequestResolution;

export declare namespace GptImage25FlareRequestResolution {
  export type Raw = '1K' | '2K' | '4K';
}
