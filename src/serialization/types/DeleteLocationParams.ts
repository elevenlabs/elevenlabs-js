import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteLocationParamsRequest,
  deleteLocationParamsResponse,
} from '../../api/types/DeleteLocationParams';
import type { DeleteLocationParamsSmbToolType } from './DeleteLocationParamsSmbToolType';

export const DeleteLocationParams: core.serialization.Schema<
  DeleteLocationParams.Raw,
  ElevenLabs.DeleteLocationParams
> = deleteLocationParamsResponse;

export declare namespace DeleteLocationParams {
  export interface Raw {
    smb_tool_type?: DeleteLocationParamsSmbToolType.Raw | null;
  }
}
