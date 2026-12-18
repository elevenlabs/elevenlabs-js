import * as core from '../../core';
import { CallingIntervalPolicy, callingIntervalPolicy } from './CallingIntervalPolicy';

export interface DateOverride {
  /** First local date the override applies on. */
  startDate: string;
  /** Last local date the override applies on, inclusive. */
  endDate: string;
  /** Calling windows on every day from `start_date` to `end_date`, replacing the weekly ones. Empty means no calls on those days. */
  intervals?: CallingIntervalPolicy[];
  /** What the override is for, such as `Christmas`. */
  name?: string;
}
/**
 * zurg schema for the DateOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dateOverride: core.serialization.Schema<any, DateOverride> = core.serialization.object(
  {
    startDate: core.serialization.property('start_date', core.serialization.string()),
    endDate: core.serialization.property('end_date', core.serialization.string()),
    intervals: core.serialization
      .list(core.serialization.lazy(() => callingIntervalPolicy))
      .optional(),
    name: core.serialization.string().optional(),
  },
);
export const dateOverrideResponse = dateOverride;
export const dateOverrideRequest = dateOverride;
