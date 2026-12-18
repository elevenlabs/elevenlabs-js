import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createClientParamsRequest,
  createClientParamsResponse,
} from '../../api/types/CreateClientParams';
import type { CreateClientParamsSmbToolType } from './CreateClientParamsSmbToolType';

export const CreateClientParams: core.serialization.Schema<
  CreateClientParams.Raw,
  ElevenLabs.CreateClientParams
> = createClientParamsResponse;

export declare namespace CreateClientParams {
  export interface Raw {
    smb_tool_type?: CreateClientParamsSmbToolType.Raw | null;
  }
}
