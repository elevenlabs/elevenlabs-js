import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateBusinessInfoParamsRequest,
  updateBusinessInfoParamsResponse,
} from '../../api/types/UpdateBusinessInfoParams';
import type { UpdateBusinessInfoParamsSmbToolType } from './UpdateBusinessInfoParamsSmbToolType';

export const UpdateBusinessInfoParams: core.serialization.Schema<
  UpdateBusinessInfoParams.Raw,
  ElevenLabs.UpdateBusinessInfoParams
> = updateBusinessInfoParamsResponse;

export declare namespace UpdateBusinessInfoParams {
  export interface Raw {
    smb_tool_type?: UpdateBusinessInfoParamsSmbToolType.Raw | null;
  }
}
