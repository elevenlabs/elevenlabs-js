import { DateModel, dateModel } from '../../../../../../types/DateModel';
import { HolidayType, holidayType } from '../../../../../../types/HolidayType';
import { TimeRangeModel, timeRangeModel } from '../../../../../../types/TimeRangeModel';
import { TimeOffType, timeOffType } from '../../../../../../types/TimeOffType';

export interface ReceptionUpdateHolidayRequestPatch {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Display name of the closure or time off. */
  name?: string;
  /** Represents a calendar date as individual numeric components. */
  startDate?: DateModel;
  /** Represents a calendar date as individual numeric components. */
  endDate?: DateModel;
  /** Whether the entry closes the target for the whole range or replaces its working hours. */
  holidayType?: HolidayType;
  /** Replacement working hours when holiday_type is 'override'. */
  overrideHours?: TimeRangeModel[];
  /** What a time-off entry blocks: a staff member, an asset, or a location. */
  timeOffType?: TimeOffType;
  /** The staff member or asset ID; required when time_off_type is 'staff' or 'asset'. */
  resourceId?: string;
  /** For LOCATION type: the location this closure applies to. */
  locationId?: string;
  /** Optional note on why the closure or time off happens, up to 500 characters. */
  reason?: string;
}
