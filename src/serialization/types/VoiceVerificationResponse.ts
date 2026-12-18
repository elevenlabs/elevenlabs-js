import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceVerificationResponseRequest,
  voiceVerificationResponseResponse,
} from '../../api/types/VoiceVerificationResponse';
import type { VerificationAttemptResponse } from './VerificationAttemptResponse';

export const VoiceVerificationResponse: core.serialization.Schema<
  VoiceVerificationResponse.Raw,
  ElevenLabs.VoiceVerificationResponse
> = voiceVerificationResponseResponse;

export declare namespace VoiceVerificationResponse {
  export interface Raw {
    requires_verification: boolean;
    is_verified: boolean;
    verification_failures: string[];
    verification_attempts_count: number;
    language?: string | null;
    verification_attempts?: VerificationAttemptResponse.Raw[] | null;
  }
}
