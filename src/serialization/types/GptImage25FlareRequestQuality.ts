import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25FlareRequestQuality } from '../../api/types/GptImage25FlareRequestQuality';

export const GptImage25FlareRequestQuality: core.serialization.Schema<
  GptImage25FlareRequestQuality.Raw,
  ElevenLabs.GptImage25FlareRequestQuality
> = gptImage25FlareRequestQuality;

export declare namespace GptImage25FlareRequestQuality {
  export type Raw = 'low' | 'medium' | 'high' | 'xhigh' | 'max';
}
