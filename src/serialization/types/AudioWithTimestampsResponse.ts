import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioWithTimestampsResponseRequest,
  audioWithTimestampsResponseResponse,
} from '../../api/types/AudioWithTimestampsResponse';
import type { CharacterAlignmentResponseModel } from './CharacterAlignmentResponseModel';

export const AudioWithTimestampsResponse: core.serialization.Schema<
  AudioWithTimestampsResponse.Raw,
  ElevenLabs.AudioWithTimestampsResponse
> = audioWithTimestampsResponseResponse;

export declare namespace AudioWithTimestampsResponse {
  export interface Raw {
    audio_base64: string;
    alignment?: CharacterAlignmentResponseModel.Raw | null;
    normalized_alignment?: CharacterAlignmentResponseModel.Raw | null;
  }
}
