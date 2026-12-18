import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteServiceParamsRequest,
  deleteServiceParamsResponse,
} from '../../api/types/DeleteServiceParams';
import type { DeleteServiceParamsSmbToolType } from './DeleteServiceParamsSmbToolType';

export const DeleteServiceParams: core.serialization.Schema<
  DeleteServiceParams.Raw,
  ElevenLabs.DeleteServiceParams
> = deleteServiceParamsResponse;

export declare namespace DeleteServiceParams {
  export interface Raw {
    smb_tool_type?: DeleteServiceParamsSmbToolType.Raw | null;
  }
}
