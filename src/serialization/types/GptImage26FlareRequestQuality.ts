import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26FlareRequestQuality } from '../../api/types/GptImage26FlareRequestQuality';

export const GptImage26FlareRequestQuality: core.serialization.Schema<
  GptImage26FlareRequestQuality.Raw,
  ElevenLabs.GptImage26FlareRequestQuality
> = gptImage26FlareRequestQuality;

export declare namespace GptImage26FlareRequestQuality {
  export type Raw = 'low' | 'medium' | 'high' | 'xhigh' | 'max';
}
