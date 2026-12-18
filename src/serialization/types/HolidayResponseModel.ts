import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  holidayResponseModelRequest,
  holidayResponseModelResponse,
} from '../../api/types/HolidayResponseModel';
import type { DateModel } from './DateModel';
import type { HolidayType } from './HolidayType';
import type { TimeOffType } from './TimeOffType';
import type { TimeRangeModel } from './TimeRangeModel';

export const HolidayResponseModel: core.serialization.Schema<
  HolidayResponseModel.Raw,
  ElevenLabs.HolidayResponseModel
> = holidayResponseModelResponse;

export declare namespace HolidayResponseModel {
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
    id: string;
    created_at_unix: number;
    updated_at_unix: number;
  }
}
