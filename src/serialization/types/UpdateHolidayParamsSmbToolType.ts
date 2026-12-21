import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateHolidayParamsSmbToolType } from '../../api/types/UpdateHolidayParamsSmbToolType';

export const UpdateHolidayParamsSmbToolType: core.serialization.Schema<
  UpdateHolidayParamsSmbToolType.Raw,
  ElevenLabs.UpdateHolidayParamsSmbToolType
> = updateHolidayParamsSmbToolType;

export declare namespace UpdateHolidayParamsSmbToolType {
  export type Raw = 'update_holiday';
}
