import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26SunburstRequestQuality } from '../../api/types/GptImage26SunburstRequestQuality';

export const GptImage26SunburstRequestQuality: core.serialization.Schema<
  GptImage26SunburstRequestQuality.Raw,
  ElevenLabs.GptImage26SunburstRequestQuality
> = gptImage26SunburstRequestQuality;

export declare namespace GptImage26SunburstRequestQuality {
  export type Raw = 'low' | 'medium' | 'high' | 'xhigh' | 'max';
}
