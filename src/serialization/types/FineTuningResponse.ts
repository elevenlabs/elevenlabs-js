import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  fineTuningResponseRequest,
  fineTuningResponseResponse,
} from '../../api/types/FineTuningResponse';
import type { FineTuningResponseStateValue } from './FineTuningResponseStateValue';
import type { ManualVerificationResponse } from './ManualVerificationResponse';
import type { VerificationAttemptResponse } from './VerificationAttemptResponse';

export const FineTuningResponse: core.serialization.Schema<
  FineTuningResponse.Raw,
  ElevenLabs.FineTuningResponse
> = fineTuningResponseResponse;

export declare namespace FineTuningResponse {
  export interface Raw {
    is_allowed_to_fine_tune?: boolean | null;
    state?: Record<string, FineTuningResponseStateValue.Raw> | null;
    verification_failures?: string[] | null;
    verification_attempts_count?: number | null;
    manual_verification_requested?: boolean | null;
    language?: string | null;
    progress?: Record<string, number> | null;
    message?: Record<string, string> | null;
    dataset_duration_seconds?: number | null;
    verification_attempts?: VerificationAttemptResponse.Raw[] | null;
    slice_ids?: string[] | null;
    manual_verification?: ManualVerificationResponse.Raw | null;
    max_verification_attempts?: number | null;
    next_max_verification_attempts_reset_unix_ms?: number | null;
    finetuning_state?: unknown | null;
  }
}
