import * as core from '../../core';
import {
  VerificationAttemptResponse,
  verificationAttemptResponse,
} from './VerificationAttemptResponse';
import {
  ManualVerificationResponse,
  manualVerificationResponse,
} from './ManualVerificationResponse';
import {
  FineTuningResponseStateValue,
  fineTuningResponseStateValue,
} from './FineTuningResponseStateValue';

export interface FineTuningResponse {
  /** Whether the user is allowed to fine-tune the voice. */
  isAllowedToFineTune?: boolean;
  /** The state of the fine-tuning process for each model. */
  state?: Record<string, FineTuningResponseStateValue>;
  /** List of verification failures in the fine-tuning process. */
  verificationFailures?: string[];
  /** The number of verification attempts in the fine-tuning process. */
  verificationAttemptsCount?: number;
  /** Whether a manual verification was requested for the fine-tuning process. */
  manualVerificationRequested?: boolean;
  /** The language of the fine-tuning process. */
  language?: string;
  /** The progress of the fine-tuning process. */
  progress?: Record<string, number>;
  /** The message of the fine-tuning process. */
  message?: Record<string, string>;
  /** The duration of the dataset in seconds. */
  datasetDurationSeconds?: number;
  /** The number of verification attempts. */
  verificationAttempts?: VerificationAttemptResponse[];
  /** List of slice IDs. */
  sliceIds?: string[];
  /** The manual verification of the fine-tuning process. */
  manualVerification?: ManualVerificationResponse;
  /** The maximum number of verification attempts. */
  maxVerificationAttempts?: number;
  /** The next maximum verification attempts reset time in Unix milliseconds. */
  nextMaxVerificationAttemptsResetUnixMs?: number;
  finetuningState?: unknown;
}
/**
 * zurg schema for the FineTuningResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fineTuningResponse: core.serialization.Schema<any, FineTuningResponse> =
  core.serialization.object({
    isAllowedToFineTune: core.serialization.property(
      'is_allowed_to_fine_tune',
      core.serialization.boolean().optional(),
    ),
    state: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => fineTuningResponseStateValue),
      )
      .optional(),
    verificationFailures: core.serialization.property(
      'verification_failures',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    verificationAttemptsCount: core.serialization.property(
      'verification_attempts_count',
      core.serialization.number().optional(),
    ),
    manualVerificationRequested: core.serialization.property(
      'manual_verification_requested',
      core.serialization.boolean().optional(),
    ),
    language: core.serialization.string().optional(),
    progress: core.serialization
      .record(core.serialization.string(), core.serialization.number())
      .optional(),
    message: core.serialization
      .record(core.serialization.string(), core.serialization.string())
      .optional(),
    datasetDurationSeconds: core.serialization.property(
      'dataset_duration_seconds',
      core.serialization.number().optional(),
    ),
    verificationAttempts: core.serialization.property(
      'verification_attempts',
      core.serialization
        .list(core.serialization.lazy(() => verificationAttemptResponse))
        .optional(),
    ),
    sliceIds: core.serialization.property(
      'slice_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    manualVerification: core.serialization.property(
      'manual_verification',
      core.serialization.lazy(() => manualVerificationResponse).optional(),
    ),
    maxVerificationAttempts: core.serialization.property(
      'max_verification_attempts',
      core.serialization.number().optional(),
    ),
    nextMaxVerificationAttemptsResetUnixMs: core.serialization.property(
      'next_max_verification_attempts_reset_unix_ms',
      core.serialization.number().optional(),
    ),
    finetuningState: core.serialization.property(
      'finetuning_state',
      core.serialization.unknown().optional(),
    ),
  });
export const fineTuningResponseResponse = fineTuningResponse;
export const fineTuningResponseRequest = fineTuningResponse;
