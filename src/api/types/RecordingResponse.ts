import * as core from '../../core';

export interface RecordingResponse {
  /** The ID of the recording. */
  recordingId: string;
  /** The MIME type of the recording. */
  mimeType: string;
  /** The size of the recording in bytes. */
  sizeBytes: number;
  /** The date of the recording in Unix time. */
  uploadDateUnix: number;
  /** The transcription of the recording. */
  transcription: string;
}
/**
 * zurg schema for the RecordingResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const recordingResponse: core.serialization.Schema<any, RecordingResponse> =
  core.serialization.object({
    recordingId: core.serialization.property('recording_id', core.serialization.string()),
    mimeType: core.serialization.property('mime_type', core.serialization.string()),
    sizeBytes: core.serialization.property('size_bytes', core.serialization.number()),
    uploadDateUnix: core.serialization.property('upload_date_unix', core.serialization.number()),
    transcription: core.serialization.string(),
  });
export const recordingResponseResponse = recordingResponse;
export const recordingResponseRequest = recordingResponse;
