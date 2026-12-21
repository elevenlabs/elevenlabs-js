import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateHolidayParamsRequest,
  updateHolidayParamsResponse,
} from '../../api/types/UpdateHolidayParams';
import type { UpdateHolidayParamsSmbToolType } from './UpdateHolidayParamsSmbToolType';

export const UpdateHolidayParams: core.serialization.Schema<
  UpdateHolidayParams.Raw,
  ElevenLabs.UpdateHolidayParams
> = updateHolidayParamsResponse;

export declare namespace UpdateHolidayParams {
  export interface Raw {
    smb_tool_type?: UpdateHolidayParamsSmbToolType.Raw | null;
  }
}
