import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { similarVoiceRequest, similarVoiceResponse } from '../../api/types/SimilarVoice';
import type { VoiceCategory } from './VoiceCategory';

export const SimilarVoice: core.serialization.Schema<SimilarVoice.Raw, ElevenLabs.SimilarVoice> =
  similarVoiceResponse;

export declare namespace SimilarVoice {
  export interface Raw {
    voice_id: string;
    name: string;
    category: VoiceCategory.Raw;
    description?: string | null;
    preview_url?: string | null;
  }
}
