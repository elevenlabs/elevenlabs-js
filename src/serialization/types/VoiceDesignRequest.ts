import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceDesignRequestRequest,
  voiceDesignRequestResponse,
} from '../../api/types/VoiceDesignRequest';

export const VoiceDesignRequest: core.serialization.Schema<
  VoiceDesignRequest.Raw,
  ElevenLabs.VoiceDesignRequest
> = voiceDesignRequestResponse;

export declare namespace VoiceDesignRequest {
  export interface Raw {
    voice_description: string;
    text?: string | null;
    auto_generate_text?: boolean | null;
    loudness?: number | null;
    quality?: number | null;
    seed?: number | null;
    guidance_scale?: number | null;
    should_enhance?: boolean | null;
  }
}
