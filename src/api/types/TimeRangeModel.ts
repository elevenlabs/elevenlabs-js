import * as core from '../../core';

/**
 * Represents a time-of-day range (e.g., 09:00-17:00) commonly used for
working hours, available hours, or recurring schedules.
 */
export interface TimeRangeModel {
  /** Start hour (0-23) */
  startHour: number;
  /** Start minute (0-59) */
  startMinute: number;
  /** End hour (0-24, where 24:00 means midnight end-of-day) */
  endHour: number;
  /** End minute (0-59) */
  endMinute: number;
}
/**
 * zurg schema for the TimeRangeModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const timeRangeModel: core.serialization.Schema<any, TimeRangeModel> =
  core.serialization.object({
    startHour: core.serialization.property('start_hour', core.serialization.number()),
    startMinute: core.serialization.property('start_minute', core.serialization.number()),
    endHour: core.serialization.property('end_hour', core.serialization.number()),
    endMinute: core.serialization.property('end_minute', core.serialization.number()),
  });
export const timeRangeModelResponse = timeRangeModel;
export const timeRangeModelRequest = timeRangeModel;
