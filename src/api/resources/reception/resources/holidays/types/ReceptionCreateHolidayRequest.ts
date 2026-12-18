import * as core from '../../../../../../core';
import { DateModel, dateModel } from '../../../../../types/DateModel';
import { HolidayType, holidayType } from '../../../../../types/HolidayType';
import { TimeRangeModel, timeRangeModel } from '../../../../../types/TimeRangeModel';
import { TimeOffType, timeOffType } from '../../../../../types/TimeOffType';
import { ReceptionCreateHolidayRequest } from '../client/requests/ReceptionCreateHolidayRequest';

export type { ReceptionCreateHolidayRequest };
/**
 * zurg schema for the ReceptionCreateHolidayRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCreateHolidayRequest = core.serialization.object({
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
});
export const receptionCreateHolidayRequestResponse = receptionCreateHolidayRequest;
export const receptionCreateHolidayRequestRequest = receptionCreateHolidayRequest;
