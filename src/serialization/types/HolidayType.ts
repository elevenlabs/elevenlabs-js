import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { holidayType } from '../../api/types/HolidayType';

export const HolidayType: core.serialization.Schema<HolidayType.Raw, ElevenLabs.HolidayType> =
  holidayType;

export declare namespace HolidayType {
  export type Raw = 'closed' | 'override';
}
