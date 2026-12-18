import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getScheduleParamsRequest,
  getScheduleParamsResponse,
} from '../../api/types/GetScheduleParams';
import type { GetScheduleParamsSmbToolType } from './GetScheduleParamsSmbToolType';

export const GetScheduleParams: core.serialization.Schema<
  GetScheduleParams.Raw,
  ElevenLabs.GetScheduleParams
> = getScheduleParamsResponse;

export declare namespace GetScheduleParams {
  export interface Raw {
    smb_tool_type?: GetScheduleParamsSmbToolType.Raw | null;
    include_location_filter?: boolean | null;
  }
}
