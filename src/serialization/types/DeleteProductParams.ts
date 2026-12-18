import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteProductParamsRequest,
  deleteProductParamsResponse,
} from '../../api/types/DeleteProductParams';
import type { DeleteProductParamsSmbToolType } from './DeleteProductParamsSmbToolType';

export const DeleteProductParams: core.serialization.Schema<
  DeleteProductParams.Raw,
  ElevenLabs.DeleteProductParams
> = deleteProductParamsResponse;

export declare namespace DeleteProductParams {
  export interface Raw {
    smb_tool_type?: DeleteProductParamsSmbToolType.Raw | null;
  }
}
