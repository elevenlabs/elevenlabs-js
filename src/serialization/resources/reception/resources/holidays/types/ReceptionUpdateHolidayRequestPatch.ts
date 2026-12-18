import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionUpdateHolidayRequestPatchRequest,
  receptionUpdateHolidayRequestPatchResponse,
} from '../../../../../../api/resources/reception/resources/holidays/types/ReceptionUpdateHolidayRequestPatch';
import type { DateModel } from '../../../../../types/DateModel';
import type { HolidayType } from '../../../../../types/HolidayType';
import type { TimeOffType } from '../../../../../types/TimeOffType';
import type { TimeRangeModel } from '../../../../../types/TimeRangeModel';

export const ReceptionUpdateHolidayRequestPatch: core.serialization.Schema<
  ReceptionUpdateHolidayRequestPatch.Raw,
  ElevenLabs.reception.holidays.ReceptionUpdateHolidayRequestPatch
> = receptionUpdateHolidayRequestPatchResponse as unknown as core.serialization.Schema<
  ReceptionUpdateHolidayRequestPatch.Raw,
  ElevenLabs.reception.holidays.ReceptionUpdateHolidayRequestPatch
>;

export declare namespace ReceptionUpdateHolidayRequestPatch {
  export interface Raw {
    name?: string | null;
    start_date?: DateModel.Raw | null;
    end_date?: DateModel.Raw | null;
    holiday_type?: HolidayType.Raw | null;
    override_hours?: TimeRangeModel.Raw[] | null;
    time_off_type?: TimeOffType.Raw | null;
    resource_id?: string | null;
    location_id?: string | null;
    reason?: string | null;
  }
}
