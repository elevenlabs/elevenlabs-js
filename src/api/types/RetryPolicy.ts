import * as core from '../../core';
import { IntervalPlacement, intervalPlacement } from './IntervalPlacement';

export interface RetryPolicy {
  /** How long to wait before a short retry. */
  retryDelaySeconds?: number;
  /** Retries a calling window allows after a failed call. Once used up, the next retry waits for the following window, which starts afresh. */
  maxShortRetries?: number;
  /** The most calls a lead gets, counting the first. */
  maxTotalCalls?: number;
  /** The most callbacks to honor for one number. */
  maxCallbacks?: number;
  /** The most times a lead follows a request to call another number. */
  maxRedirects?: number;
  intervalPlacement?: IntervalPlacement;
  /** How far `rotate` placement moves each call. Only used by `rotate`. */
  rotateStepSeconds?: number;
  /** Calls to one number that may fail in a row before the lead moves on to its next listed number, or ends when there is none. An answered call, or a redirect to a new number, restarts the count. Unset leaves only `max_total_calls`. */
  maxConsecutiveFailuresPerNumber?: number;
}
/**
 * zurg schema for the RetryPolicy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const retryPolicy: core.serialization.Schema<any, RetryPolicy> = core.serialization.object({
  retryDelaySeconds: core.serialization.property(
    'retry_delay_seconds',
    core.serialization.number().optional(),
  ),
  maxShortRetries: core.serialization.property(
    'max_short_retries',
    core.serialization.number().optional(),
  ),
  maxTotalCalls: core.serialization.property(
    'max_total_calls',
    core.serialization.number().optional(),
  ),
  maxCallbacks: core.serialization.property(
    'max_callbacks',
    core.serialization.number().optional(),
  ),
  maxRedirects: core.serialization.property(
    'max_redirects',
    core.serialization.number().optional(),
  ),
  intervalPlacement: core.serialization.property(
    'interval_placement',
    core.serialization.lazy(() => intervalPlacement).optional(),
  ),
  rotateStepSeconds: core.serialization.property(
    'rotate_step_seconds',
    core.serialization.number().optional(),
  ),
  maxConsecutiveFailuresPerNumber: core.serialization.property(
    'max_consecutive_failures_per_number',
    core.serialization.number().optional(),
  ),
});
export const retryPolicyResponse = retryPolicy;
export const retryPolicyRequest = retryPolicy;
