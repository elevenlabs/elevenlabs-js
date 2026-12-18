import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createServiceParamsRequest,
  createServiceParamsResponse,
} from '../../api/types/CreateServiceParams';
import type { CreateServiceParamsSmbToolType } from './CreateServiceParamsSmbToolType';

export const CreateServiceParams: core.serialization.Schema<
  CreateServiceParams.Raw,
  ElevenLabs.CreateServiceParams
> = createServiceParamsResponse;

export declare namespace CreateServiceParams {
  export interface Raw {
    smb_tool_type?: CreateServiceParamsSmbToolType.Raw | null;
  }
}
