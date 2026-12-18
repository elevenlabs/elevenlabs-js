import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  voiceRemixRequestModelRequest,
  voiceRemixRequestModelResponse,
} from '../../../../api/resources/textToVoice/types/VoiceRemixRequestModel';
import type { VoiceRemixRequestModelModelId } from './VoiceRemixRequestModelModelId';

export const VoiceRemixRequestModel: core.serialization.Schema<
  VoiceRemixRequestModel.Raw,
  ElevenLabs.textToVoice.VoiceRemixRequestModel
> = voiceRemixRequestModelResponse as unknown as core.serialization.Schema<
  VoiceRemixRequestModel.Raw,
  ElevenLabs.textToVoice.VoiceRemixRequestModel
>;

export declare namespace VoiceRemixRequestModel {
  export interface Raw {
    voice_description: string;
    text?: string | null;
    auto_generate_text?: boolean | null;
    loudness?: number | null;
    seed?: number | null;
    guidance_scale?: number | null;
    stream_previews?: boolean | null;
    remixing_session_id?: string | null;
    remixing_session_iteration_id?: string | null;
    prompt_strength?: number | null;
    model_id?: VoiceRemixRequestModelModelId.Raw | null;
  }
}
