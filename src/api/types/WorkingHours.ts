import * as core from '../../core';
import { TimeRangeModel, timeRangeModel } from './TimeRangeModel';

export interface WorkingHours {
  /** Open time ranges per day of the week, keyed 0 (Monday) to 6 (Sunday). A day with no ranges is closed. */
  hours?: Record<string, TimeRangeModel[]>;
  /** Timezone of these hours. Null uses the business's timezone. */
  timezone?: string;
}
/**
 * zurg schema for the WorkingHours model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workingHours: core.serialization.Schema<any, WorkingHours> = core.serialization.object(
  {
    hours: core.serialization
      .record(
        core.serialization.string(),
        core.serialization.list(core.serialization.lazy(() => timeRangeModel)),
      )
      .optional(),
    timezone: core.serialization.string().optional(),
  },
);
export const workingHoursResponse = workingHours;
export const workingHoursRequest = workingHours;
