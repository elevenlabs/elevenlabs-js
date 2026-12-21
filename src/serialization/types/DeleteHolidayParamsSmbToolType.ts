import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteHolidayParamsSmbToolType } from '../../api/types/DeleteHolidayParamsSmbToolType';

export const DeleteHolidayParamsSmbToolType: core.serialization.Schema<
  DeleteHolidayParamsSmbToolType.Raw,
  ElevenLabs.DeleteHolidayParamsSmbToolType
> = deleteHolidayParamsSmbToolType;

export declare namespace DeleteHolidayParamsSmbToolType {
  export type Raw = 'delete_holiday';
}
