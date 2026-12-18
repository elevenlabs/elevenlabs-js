import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getAgentConfigParamsSmbToolType } from '../../api/types/GetAgentConfigParamsSmbToolType';

export const GetAgentConfigParamsSmbToolType: core.serialization.Schema<
  GetAgentConfigParamsSmbToolType.Raw,
  ElevenLabs.GetAgentConfigParamsSmbToolType
> = getAgentConfigParamsSmbToolType;

export declare namespace GetAgentConfigParamsSmbToolType {
  export type Raw = 'get_agent_config';
}
