import * as core from '../../core';
import { CallingIntervalPolicy, callingIntervalPolicy } from './CallingIntervalPolicy';

export interface CallingPeriod {
  /** Days the intervals apply on, from `0` (Monday) to `6` (Sunday). */
  weekdays: number[];
  /** Windows on each of those days. They may not overlap on any day. */
  intervals: CallingIntervalPolicy[];
}
/**
 * zurg schema for the CallingPeriod model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const callingPeriod: core.serialization.Schema<any, CallingPeriod> =
  core.serialization.object({
    weekdays: core.serialization.list(core.serialization.number()),
    intervals: core.serialization.list(core.serialization.lazy(() => callingIntervalPolicy)),
  });
export const callingPeriodResponse = callingPeriod;
export const callingPeriodRequest = callingPeriod;
