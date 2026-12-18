import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteHolidayParamsRequest,
  deleteHolidayParamsResponse,
} from '../../api/types/DeleteHolidayParams';
import type { DeleteHolidayParamsSmbToolType } from './DeleteHolidayParamsSmbToolType';

export const DeleteHolidayParams: core.serialization.Schema<
  DeleteHolidayParams.Raw,
  ElevenLabs.DeleteHolidayParams
> = deleteHolidayParamsResponse;

export declare namespace DeleteHolidayParams {
  export interface Raw {
    smb_tool_type?: DeleteHolidayParamsSmbToolType.Raw | null;
  }
}
