import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateOrderParamsRequest,
  updateOrderParamsResponse,
} from '../../api/types/UpdateOrderParams';
import type { UpdateOrderParamsSmbToolType } from './UpdateOrderParamsSmbToolType';

export const UpdateOrderParams: core.serialization.Schema<
  UpdateOrderParams.Raw,
  ElevenLabs.UpdateOrderParams
> = updateOrderParamsResponse;

export declare namespace UpdateOrderParams {
  export interface Raw {
    smb_tool_type?: UpdateOrderParamsSmbToolType.Raw | null;
  }
}
