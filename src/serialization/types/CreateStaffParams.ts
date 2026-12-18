import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createStaffParamsRequest,
  createStaffParamsResponse,
} from '../../api/types/CreateStaffParams';
import type { CreateStaffParamsSmbToolType } from './CreateStaffParamsSmbToolType';

export const CreateStaffParams: core.serialization.Schema<
  CreateStaffParams.Raw,
  ElevenLabs.CreateStaffParams
> = createStaffParamsResponse;

export declare namespace CreateStaffParams {
  export interface Raw {
    smb_tool_type?: CreateStaffParamsSmbToolType.Raw | null;
    per_resource_timezones?: boolean | null;
  }
}
