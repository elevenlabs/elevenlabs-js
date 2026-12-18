import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceSamplePreviewResponseModelRequest,
  voiceSamplePreviewResponseModelResponse,
} from '../../api/types/VoiceSamplePreviewResponseModel';

export const VoiceSamplePreviewResponseModel: core.serialization.Schema<
  VoiceSamplePreviewResponseModel.Raw,
  ElevenLabs.VoiceSamplePreviewResponseModel
> = voiceSamplePreviewResponseModelResponse;

export declare namespace VoiceSamplePreviewResponseModel {
  export interface Raw {
    audio_base_64: string;
    voice_id: string;
    sample_id: string;
    media_type: string;
    duration_secs?: number | null;
  }
}
