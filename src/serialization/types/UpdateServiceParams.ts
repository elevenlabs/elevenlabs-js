import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateServiceParamsRequest,
  updateServiceParamsResponse,
} from '../../api/types/UpdateServiceParams';
import type { UpdateServiceParamsSmbToolType } from './UpdateServiceParamsSmbToolType';

export const UpdateServiceParams: core.serialization.Schema<
  UpdateServiceParams.Raw,
  ElevenLabs.UpdateServiceParams
> = updateServiceParamsResponse;

export declare namespace UpdateServiceParams {
  export interface Raw {
    smb_tool_type?: UpdateServiceParamsSmbToolType.Raw | null;
  }
}
