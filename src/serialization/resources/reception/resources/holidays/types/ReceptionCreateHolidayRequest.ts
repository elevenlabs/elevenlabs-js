import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionCreateHolidayRequestRequest,
  receptionCreateHolidayRequestResponse,
} from '../../../../../../api/resources/reception/resources/holidays/types/ReceptionCreateHolidayRequest';
import type { DateModel } from '../../../../../types/DateModel';
import type { HolidayType } from '../../../../../types/HolidayType';
import type { TimeOffType } from '../../../../../types/TimeOffType';
import type { TimeRangeModel } from '../../../../../types/TimeRangeModel';

export const ReceptionCreateHolidayRequest: core.serialization.Schema<
  ReceptionCreateHolidayRequest.Raw,
  ElevenLabs.reception.holidays.ReceptionCreateHolidayRequest
> = receptionCreateHolidayRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateHolidayRequest.Raw,
  ElevenLabs.reception.holidays.ReceptionCreateHolidayRequest
>;

export declare namespace ReceptionCreateHolidayRequest {
  export interface Raw {
    name: string;
    start_date: DateModel.Raw;
    end_date: DateModel.Raw;
    holiday_type?: HolidayType.Raw | null;
    override_hours?: TimeRangeModel.Raw[] | null;
    time_off_type: TimeOffType.Raw;
    resource_id?: string | null;
    location_id?: string | null;
    reason?: string | null;
  }
}
