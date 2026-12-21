import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25SunburstRequestResolution } from '../../api/types/GptImage25SunburstRequestResolution';

export const GptImage25SunburstRequestResolution: core.serialization.Schema<
  GptImage25SunburstRequestResolution.Raw,
  ElevenLabs.GptImage25SunburstRequestResolution
> = gptImage25SunburstRequestResolution;

export declare namespace GptImage25SunburstRequestResolution {
  export type Raw = '1K' | '2K' | '4K';
}
