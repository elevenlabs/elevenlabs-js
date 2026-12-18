import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createHolidayParamsRequest,
  createHolidayParamsResponse,
} from '../../api/types/CreateHolidayParams';
import type { CreateHolidayParamsSmbToolType } from './CreateHolidayParamsSmbToolType';

export const CreateHolidayParams: core.serialization.Schema<
  CreateHolidayParams.Raw,
  ElevenLabs.CreateHolidayParams
> = createHolidayParamsResponse;

export declare namespace CreateHolidayParams {
  export interface Raw {
    smb_tool_type?: CreateHolidayParamsSmbToolType.Raw | null;
  }
}
