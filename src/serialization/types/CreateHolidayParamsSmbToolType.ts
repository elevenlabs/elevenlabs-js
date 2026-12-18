import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createHolidayParamsSmbToolType } from '../../api/types/CreateHolidayParamsSmbToolType';

export const CreateHolidayParamsSmbToolType: core.serialization.Schema<
  CreateHolidayParamsSmbToolType.Raw,
  ElevenLabs.CreateHolidayParamsSmbToolType
> = createHolidayParamsSmbToolType;

export declare namespace CreateHolidayParamsSmbToolType {
  export type Raw = 'create_holiday';
}
