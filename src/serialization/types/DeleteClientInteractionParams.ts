import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteClientInteractionParamsRequest,
  deleteClientInteractionParamsResponse,
} from '../../api/types/DeleteClientInteractionParams';
import type { DeleteClientInteractionParamsSmbToolType } from './DeleteClientInteractionParamsSmbToolType';

export const DeleteClientInteractionParams: core.serialization.Schema<
  DeleteClientInteractionParams.Raw,
  ElevenLabs.DeleteClientInteractionParams
> = deleteClientInteractionParamsResponse;

export declare namespace DeleteClientInteractionParams {
  export interface Raw {
    smb_tool_type?: DeleteClientInteractionParamsSmbToolType.Raw | null;
  }
}
