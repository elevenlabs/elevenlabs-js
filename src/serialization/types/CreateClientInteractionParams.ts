import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createClientInteractionParamsRequest,
  createClientInteractionParamsResponse,
} from '../../api/types/CreateClientInteractionParams';
import type { CreateClientInteractionParamsSmbToolType } from './CreateClientInteractionParamsSmbToolType';

export const CreateClientInteractionParams: core.serialization.Schema<
  CreateClientInteractionParams.Raw,
  ElevenLabs.CreateClientInteractionParams
> = createClientInteractionParamsResponse;

export declare namespace CreateClientInteractionParams {
  export interface Raw {
    smb_tool_type?: CreateClientInteractionParamsSmbToolType.Raw | null;
  }
}
