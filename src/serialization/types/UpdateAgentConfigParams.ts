import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateAgentConfigParamsRequest,
  updateAgentConfigParamsResponse,
} from '../../api/types/UpdateAgentConfigParams';
import type { UpdateAgentConfigParamsSmbToolType } from './UpdateAgentConfigParamsSmbToolType';

export const UpdateAgentConfigParams: core.serialization.Schema<
  UpdateAgentConfigParams.Raw,
  ElevenLabs.UpdateAgentConfigParams
> = updateAgentConfigParamsResponse;

export declare namespace UpdateAgentConfigParams {
  export interface Raw {
    smb_tool_type?: UpdateAgentConfigParamsSmbToolType.Raw | null;
  }
}
