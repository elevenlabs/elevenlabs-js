import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentConfigParamsRequest,
  getAgentConfigParamsResponse,
} from '../../api/types/GetAgentConfigParams';
import type { GetAgentConfigParamsSmbToolType } from './GetAgentConfigParamsSmbToolType';

export const GetAgentConfigParams: core.serialization.Schema<
  GetAgentConfigParams.Raw,
  ElevenLabs.GetAgentConfigParams
> = getAgentConfigParamsResponse;

export declare namespace GetAgentConfigParams {
  export interface Raw {
    smb_tool_type?: GetAgentConfigParamsSmbToolType.Raw | null;
  }
}
