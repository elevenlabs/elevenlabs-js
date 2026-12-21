import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteClientParamsRequest,
  deleteClientParamsResponse,
} from '../../api/types/DeleteClientParams';
import type { DeleteClientParamsSmbToolType } from './DeleteClientParamsSmbToolType';

export const DeleteClientParams: core.serialization.Schema<
  DeleteClientParams.Raw,
  ElevenLabs.DeleteClientParams
> = deleteClientParamsResponse;

export declare namespace DeleteClientParams {
  export interface Raw {
    smb_tool_type?: DeleteClientParamsSmbToolType.Raw | null;
  }
}
