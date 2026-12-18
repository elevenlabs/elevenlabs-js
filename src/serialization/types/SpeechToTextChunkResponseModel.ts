import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechToTextChunkResponseModelRequest,
  speechToTextChunkResponseModelResponse,
} from '../../api/types/SpeechToTextChunkResponseModel';
import type { AdditionalFormatResponseModel } from './AdditionalFormatResponseModel';
import type { DetectedEntity } from './DetectedEntity';
import type { SpeechToTextChunkResponseModelEditedTranscript } from './SpeechToTextChunkResponseModelEditedTranscript';
import type { SpeechToTextWordResponseModel } from './SpeechToTextWordResponseModel';

export const SpeechToTextChunkResponseModel: core.serialization.Schema<
  SpeechToTextChunkResponseModel.Raw,
  ElevenLabs.SpeechToTextChunkResponseModel
> = speechToTextChunkResponseModelResponse;

export declare namespace SpeechToTextChunkResponseModel {
  export interface Raw {
    language_code: string;
    language_probability: number;
    text: string;
    words: SpeechToTextWordResponseModel.Raw[];
    channel_index?: number | null;
    additional_formats?: AdditionalFormatResponseModel.Raw[] | null;
    transcription_id?: string | null;
    entities?: DetectedEntity.Raw[] | null;
    audio_duration_secs?: number | null;
    edited_transcript?: SpeechToTextChunkResponseModelEditedTranscript.Raw | null;
    speaker_names?: Record<string, string> | null;
  }
}
