import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  recordingResponseRequest,
  recordingResponseResponse,
} from '../../api/types/RecordingResponse';

export const RecordingResponse: core.serialization.Schema<
  RecordingResponse.Raw,
  ElevenLabs.RecordingResponse
> = recordingResponseResponse;

export declare namespace RecordingResponse {
  export interface Raw {
    recording_id: string;
    mime_type: string;
    size_bytes: number;
    upload_date_unix: number;
    transcription: string;
  }
}
