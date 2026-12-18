import * as core from '../../core';
import { DateModel, dateModel } from './DateModel';
import { HolidayType, holidayType } from './HolidayType';
import { TimeRangeModel, timeRangeModel } from './TimeRangeModel';
import { TimeOffType, timeOffType } from './TimeOffType';

/**
 * A closure or time-off entry.
 */
export interface HolidayResponseModel {
  /** Display name of the closure or time off. */
  name: string;
  /** Represents a calendar date as individual numeric components. */
  startDate: DateModel;
  /** Represents a calendar date as individual numeric components. */
  endDate: DateModel;
  /** Whether the entry closes the target for the whole range or replaces its working hours. */
  holidayType?: HolidayType;
  /** Replacement working hours when holiday_type is 'override'. */
  overrideHours?: TimeRangeModel[];
  /** What a time-off entry blocks: a staff member, an asset, or a location. */
  timeOffType: TimeOffType;
  /** The staff member or asset ID; required when time_off_type is 'staff' or 'asset'. */
  resourceId?: string;
  /** For LOCATION type: the location this closure applies to. */
  locationId?: string;
  /** Optional note on why the closure or time off happens, up to 500 characters. */
  reason?: string;
  /** The closure or time-off entry's ID. */
  id: string;
  /** When the entry was created, as a Unix timestamp in seconds. */
  createdAtUnix: number;
  /** When the entry was last updated, as a Unix timestamp in seconds. */
  updatedAtUnix: number;
}
/**
 * zurg schema for the HolidayResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const holidayResponseModel: core.serialization.Schema<any, HolidayResponseModel> =
  core.serialization.object({
    name: core.serialization.string(),
    startDate: core.serialization.property(
      'start_date',
      core.serialization.lazy(() => dateModel),
    ),
    endDate: core.serialization.property(
      'end_date',
      core.serialization.lazy(() => dateModel),
    ),
    holidayType: core.serialization.property(
      'holiday_type',
      core.serialization.lazy(() => holidayType).optional(),
    ),
    overrideHours: core.serialization.property(
      'override_hours',
      core.serialization.list(core.serialization.lazy(() => timeRangeModel)).optional(),
    ),
    timeOffType: core.serialization.property(
      'time_off_type',
      core.serialization.lazy(() => timeOffType),
    ),
    resourceId: core.serialization.property('resource_id', core.serialization.string().optional()),
    locationId: core.serialization.property('location_id', core.serialization.string().optional()),
    reason: core.serialization.string().optional(),
    id: core.serialization.string(),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
  });
export const holidayResponseModelResponse = holidayResponseModel;
export const holidayResponseModelRequest = holidayResponseModel;
