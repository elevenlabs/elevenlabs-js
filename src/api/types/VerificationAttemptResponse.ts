import * as core from '../../core';
import { RecordingResponse, recordingResponse } from './RecordingResponse';

export interface VerificationAttemptResponse {
  /** The text of the verification attempt. */
  text: string;
  /** The date of the verification attempt in Unix time. */
  dateUnix: number;
  /** Whether the verification attempt was accepted. */
  accepted: boolean;
  /** The similarity of the verification attempt. */
  similarity: number;
  /** The Levenshtein distance of the verification attempt. */
  levenshteinDistance: number;
  /** The recording of the verification attempt. */
  recording?: RecordingResponse;
}
/**
 * zurg schema for the VerificationAttemptResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const verificationAttemptResponse: core.serialization.Schema<
  any,
  VerificationAttemptResponse
> = core.serialization.object({
  text: core.serialization.string(),
  dateUnix: core.serialization.property('date_unix', core.serialization.number()),
  accepted: core.serialization.boolean(),
  similarity: core.serialization.number(),
  levenshteinDistance: core.serialization.property(
    'levenshtein_distance',
    core.serialization.number(),
  ),
  recording: core.serialization.lazy(() => recordingResponse).optional(),
});
export const verificationAttemptResponseResponse = verificationAttemptResponse;
export const verificationAttemptResponseRequest = verificationAttemptResponse;
