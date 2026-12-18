import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  verificationAttemptResponseRequest,
  verificationAttemptResponseResponse,
} from '../../api/types/VerificationAttemptResponse';
import type { RecordingResponse } from './RecordingResponse';

export const VerificationAttemptResponse: core.serialization.Schema<
  VerificationAttemptResponse.Raw,
  ElevenLabs.VerificationAttemptResponse
> = verificationAttemptResponseResponse;

export declare namespace VerificationAttemptResponse {
  export interface Raw {
    text: string;
    date_unix: number;
    accepted: boolean;
    similarity: number;
    levenshtein_distance: number;
    recording?: RecordingResponse.Raw | null;
  }
}
