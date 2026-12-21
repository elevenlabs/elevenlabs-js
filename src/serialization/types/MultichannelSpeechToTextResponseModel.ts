import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  multichannelSpeechToTextResponseModelRequest,
  multichannelSpeechToTextResponseModelResponse,
} from '../../api/types/MultichannelSpeechToTextResponseModel';
import type { SpeechToTextChunkResponseModel } from './SpeechToTextChunkResponseModel';

export const MultichannelSpeechToTextResponseModel: core.serialization.Schema<
  MultichannelSpeechToTextResponseModel.Raw,
  ElevenLabs.MultichannelSpeechToTextResponseModel
> = multichannelSpeechToTextResponseModelResponse;

export declare namespace MultichannelSpeechToTextResponseModel {
  export interface Raw {
    transcripts: SpeechToTextChunkResponseModel.Raw[];
    transcription_id?: string | null;
    audio_duration_secs?: number | null;
  }
}
