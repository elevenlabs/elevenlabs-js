import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createProductParamsRequest,
  createProductParamsResponse,
} from '../../api/types/CreateProductParams';
import type { CreateProductParamsSmbToolType } from './CreateProductParamsSmbToolType';

export const CreateProductParams: core.serialization.Schema<
  CreateProductParams.Raw,
  ElevenLabs.CreateProductParams
> = createProductParamsResponse;

export declare namespace CreateProductParams {
  export interface Raw {
    smb_tool_type?: CreateProductParamsSmbToolType.Raw | null;
  }
}
