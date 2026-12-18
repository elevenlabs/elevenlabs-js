import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26SunburstRequestResolution } from '../../api/types/GptImage26SunburstRequestResolution';

export const GptImage26SunburstRequestResolution: core.serialization.Schema<
  GptImage26SunburstRequestResolution.Raw,
  ElevenLabs.GptImage26SunburstRequestResolution
> = gptImage26SunburstRequestResolution;

export declare namespace GptImage26SunburstRequestResolution {
  export type Raw = '1K' | '2K' | '4K';
}
