import * as core from '../../core';

export interface CallingIntervalPolicy {
  /** Local start time, as `HH:MM`. */
  start: string;
  /** Local end time, as `HH:MM`; `24:00` ends at midnight. */
  end: string;
}
/**
 * zurg schema for the CallingIntervalPolicy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const callingIntervalPolicy: core.serialization.Schema<any, CallingIntervalPolicy> =
  core.serialization.object({
    start: core.serialization.string(),
    end: core.serialization.string(),
  });
export const callingIntervalPolicyResponse = callingIntervalPolicy;
export const callingIntervalPolicyRequest = callingIntervalPolicy;
