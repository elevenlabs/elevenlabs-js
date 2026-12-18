import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateProductParamsRequest,
  updateProductParamsResponse,
} from '../../api/types/UpdateProductParams';
import type { UpdateProductParamsSmbToolType } from './UpdateProductParamsSmbToolType';

export const UpdateProductParams: core.serialization.Schema<
  UpdateProductParams.Raw,
  ElevenLabs.UpdateProductParams
> = updateProductParamsResponse;

export declare namespace UpdateProductParams {
  export interface Raw {
    smb_tool_type?: UpdateProductParamsSmbToolType.Raw | null;
  }
}
