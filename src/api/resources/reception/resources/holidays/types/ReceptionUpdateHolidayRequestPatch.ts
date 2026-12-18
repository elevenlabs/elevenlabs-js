import * as core from '../../../../../../core';
import { DateModel, dateModel } from '../../../../../types/DateModel';
import { HolidayType, holidayType } from '../../../../../types/HolidayType';
import { TimeRangeModel, timeRangeModel } from '../../../../../types/TimeRangeModel';
import { TimeOffType, timeOffType } from '../../../../../types/TimeOffType';
import { ReceptionUpdateHolidayRequestPatch } from '../client/requests/ReceptionUpdateHolidayRequestPatch';

export type { ReceptionUpdateHolidayRequestPatch };
/**
 * zurg schema for the ReceptionUpdateHolidayRequestPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateHolidayRequestPatch = core.serialization.object({
  name: core.serialization.string().optional(),
  startDate: core.serialization.property(
    'start_date',
    core.serialization.lazy(() => dateModel).optional(),
  ),
  endDate: core.serialization.property(
    'end_date',
    core.serialization.lazy(() => dateModel).optional(),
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
    core.serialization.lazy(() => timeOffType).optional(),
  ),
  resourceId: core.serialization.property('resource_id', core.serialization.string().optional()),
  locationId: core.serialization.property('location_id', core.serialization.string().optional()),
  reason: core.serialization.string().optional(),
});
export const receptionUpdateHolidayRequestPatchResponse = receptionUpdateHolidayRequestPatch;
export const receptionUpdateHolidayRequestPatchRequest = receptionUpdateHolidayRequestPatch;
