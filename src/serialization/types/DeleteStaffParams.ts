import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteStaffParamsRequest,
  deleteStaffParamsResponse,
} from '../../api/types/DeleteStaffParams';
import type { DeleteStaffParamsSmbToolType } from './DeleteStaffParamsSmbToolType';

export const DeleteStaffParams: core.serialization.Schema<
  DeleteStaffParams.Raw,
  ElevenLabs.DeleteStaffParams
> = deleteStaffParamsResponse;

export declare namespace DeleteStaffParams {
  export interface Raw {
    smb_tool_type?: DeleteStaffParamsSmbToolType.Raw | null;
  }
}
