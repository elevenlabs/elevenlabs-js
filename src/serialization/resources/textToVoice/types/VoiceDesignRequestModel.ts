import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  voiceDesignRequestModelRequest,
  voiceDesignRequestModelResponse,
} from '../../../../api/resources/textToVoice/types/VoiceDesignRequestModel';
import type { VoiceDesignRequestModelModelId } from './VoiceDesignRequestModelModelId';

export const VoiceDesignRequestModel: core.serialization.Schema<
  VoiceDesignRequestModel.Raw,
  ElevenLabs.textToVoice.VoiceDesignRequestModel
> = voiceDesignRequestModelResponse as unknown as core.serialization.Schema<
  VoiceDesignRequestModel.Raw,
  ElevenLabs.textToVoice.VoiceDesignRequestModel
>;

export declare namespace VoiceDesignRequestModel {
  export interface Raw {
    voice_description: string;
    model_id?: VoiceDesignRequestModelModelId.Raw | null;
    text?: string | null;
    auto_generate_text?: boolean | null;
    loudness?: number | null;
    seed?: number | null;
    guidance_scale?: number | null;
    stream_previews?: boolean | null;
    should_enhance?: boolean | null;
    remixing_session_id?: string | null;
    remixing_session_iteration_id?: string | null;
    quality?: number | null;
    reference_audio_base64?: string | null;
    prompt_strength?: number | null;
  }
}
