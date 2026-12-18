import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voicePreviewResponseModelRequest,
  voicePreviewResponseModelResponse,
} from '../../api/types/VoicePreviewResponseModel';

export const VoicePreviewResponseModel: core.serialization.Schema<
  VoicePreviewResponseModel.Raw,
  ElevenLabs.VoicePreviewResponseModel
> = voicePreviewResponseModelResponse;

export declare namespace VoicePreviewResponseModel {
  export interface Raw {
    audio_base_64: string;
    generated_voice_id: string;
    media_type: string;
    duration_secs: number;
    language: string | null;
  }
}
