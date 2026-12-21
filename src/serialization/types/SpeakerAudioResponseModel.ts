import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speakerAudioResponseModelRequest,
  speakerAudioResponseModelResponse,
} from '../../api/types/SpeakerAudioResponseModel';

export const SpeakerAudioResponseModel: core.serialization.Schema<
  SpeakerAudioResponseModel.Raw,
  ElevenLabs.SpeakerAudioResponseModel
> = speakerAudioResponseModelResponse;

export declare namespace SpeakerAudioResponseModel {
  export interface Raw {
    audio_base_64: string;
    media_type: string;
    duration_secs: number;
  }
}
