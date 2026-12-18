import * as core from '../../core';
import {
  VerificationAttemptResponse,
  verificationAttemptResponse,
} from './VerificationAttemptResponse';

export interface VoiceVerificationResponse {
  /** Whether the voice requires verification. */
  requiresVerification: boolean;
  /** Whether the voice has been verified. */
  isVerified: boolean;
  /** List of verification failures. */
  verificationFailures: string[];
  /** The number of verification attempts. */
  verificationAttemptsCount: number;
  /** The language of the voice. */
  language?: string;
  /** Number of times a verification was attempted. */
  verificationAttempts?: VerificationAttemptResponse[];
}
/**
 * zurg schema for the VoiceVerificationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceVerificationResponse: core.serialization.Schema<any, VoiceVerificationResponse> =
  core.serialization.object({
    requiresVerification: core.serialization.property(
      'requires_verification',
      core.serialization.boolean(),
    ),
    isVerified: core.serialization.property('is_verified', core.serialization.boolean()),
    verificationFailures: core.serialization.property(
      'verification_failures',
      core.serialization.list(core.serialization.string()),
    ),
    verificationAttemptsCount: core.serialization.property(
      'verification_attempts_count',
      core.serialization.number(),
    ),
    language: core.serialization.string().optional(),
    verificationAttempts: core.serialization.property(
      'verification_attempts',
      core.serialization
        .list(core.serialization.lazy(() => verificationAttemptResponse))
        .optional(),
    ),
  });
export const voiceVerificationResponseResponse = voiceVerificationResponse;
export const voiceVerificationResponseRequest = voiceVerificationResponse;
