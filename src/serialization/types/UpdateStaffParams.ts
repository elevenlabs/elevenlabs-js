import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStaffParamsRequest,
  updateStaffParamsResponse,
} from '../../api/types/UpdateStaffParams';
import type { UpdateStaffParamsSmbToolType } from './UpdateStaffParamsSmbToolType';

export const UpdateStaffParams: core.serialization.Schema<
  UpdateStaffParams.Raw,
  ElevenLabs.UpdateStaffParams
> = updateStaffParamsResponse;

export declare namespace UpdateStaffParams {
  export interface Raw {
    smb_tool_type?: UpdateStaffParamsSmbToolType.Raw | null;
    per_resource_timezones?: boolean | null;
  }
}
