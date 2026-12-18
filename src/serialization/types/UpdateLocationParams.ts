import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateLocationParamsRequest,
  updateLocationParamsResponse,
} from '../../api/types/UpdateLocationParams';
import type { UpdateLocationParamsSmbToolType } from './UpdateLocationParamsSmbToolType';

export const UpdateLocationParams: core.serialization.Schema<
  UpdateLocationParams.Raw,
  ElevenLabs.UpdateLocationParams
> = updateLocationParamsResponse;

export declare namespace UpdateLocationParams {
  export interface Raw {
    smb_tool_type?: UpdateLocationParamsSmbToolType.Raw | null;
  }
}
