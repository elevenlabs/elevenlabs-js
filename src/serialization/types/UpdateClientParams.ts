import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateClientParamsRequest,
  updateClientParamsResponse,
} from '../../api/types/UpdateClientParams';
import type { UpdateClientParamsSmbToolType } from './UpdateClientParamsSmbToolType';

export const UpdateClientParams: core.serialization.Schema<
  UpdateClientParams.Raw,
  ElevenLabs.UpdateClientParams
> = updateClientParamsResponse;

export declare namespace UpdateClientParams {
  export interface Raw {
    smb_tool_type?: UpdateClientParamsSmbToolType.Raw | null;
  }
}
