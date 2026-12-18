import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { supportedVoiceRequest, supportedVoiceResponse } from '../../api/types/SupportedVoice';
import type { TtsModelFamily } from './TtsModelFamily';
import type { TtsOptimizeStreamingLatency } from './TtsOptimizeStreamingLatency';

export const SupportedVoice: core.serialization.Schema<
  SupportedVoice.Raw,
  ElevenLabs.SupportedVoice
> = supportedVoiceResponse;

export declare namespace SupportedVoice {
  export interface Raw {
    label: string;
    voice_id: string;
    description?: string | null;
    language?: string | null;
    model_family?: TtsModelFamily.Raw | null;
    optimize_streaming_latency?: TtsOptimizeStreamingLatency.Raw | null;
    stability?: number | null;
    speed?: number | null;
    similarity_boost?: number | null;
    clone_strength?: number | null;
    gain_db?: number | null;
  }
}
