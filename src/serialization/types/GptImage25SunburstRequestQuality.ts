import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25SunburstRequestQuality } from '../../api/types/GptImage25SunburstRequestQuality';

export const GptImage25SunburstRequestQuality: core.serialization.Schema<
  GptImage25SunburstRequestQuality.Raw,
  ElevenLabs.GptImage25SunburstRequestQuality
> = gptImage25SunburstRequestQuality;

export declare namespace GptImage25SunburstRequestQuality {
  export type Raw = 'low' | 'medium' | 'high' | 'xhigh' | 'max';
}
