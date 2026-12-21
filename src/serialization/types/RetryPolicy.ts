import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { retryPolicyRequest, retryPolicyResponse } from '../../api/types/RetryPolicy';
import type { IntervalPlacement } from './IntervalPlacement';

export const RetryPolicy: core.serialization.Schema<RetryPolicy.Raw, ElevenLabs.RetryPolicy> =
  retryPolicyResponse;

export declare namespace RetryPolicy {
  export interface Raw {
    retry_delay_seconds?: number | null;
    max_short_retries?: number | null;
    max_total_calls?: number | null;
    max_callbacks?: number | null;
    max_redirects?: number | null;
    interval_placement?: IntervalPlacement.Raw | null;
    rotate_step_seconds?: number | null;
    max_consecutive_failures_per_number?: number | null;
  }
}
