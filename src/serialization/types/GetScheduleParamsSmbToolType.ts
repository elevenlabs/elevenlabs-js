import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getScheduleParamsSmbToolType } from '../../api/types/GetScheduleParamsSmbToolType';

export const GetScheduleParamsSmbToolType: core.serialization.Schema<
  GetScheduleParamsSmbToolType.Raw,
  ElevenLabs.GetScheduleParamsSmbToolType
> = getScheduleParamsSmbToolType;

export declare namespace GetScheduleParamsSmbToolType {
  export type Raw = 'get_schedule';
}
