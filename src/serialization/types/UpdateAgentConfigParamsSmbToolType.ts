import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateAgentConfigParamsSmbToolType } from '../../api/types/UpdateAgentConfigParamsSmbToolType';

export const UpdateAgentConfigParamsSmbToolType: core.serialization.Schema<
  UpdateAgentConfigParamsSmbToolType.Raw,
  ElevenLabs.UpdateAgentConfigParamsSmbToolType
> = updateAgentConfigParamsSmbToolType;

export declare namespace UpdateAgentConfigParamsSmbToolType {
  export type Raw = 'update_agent_config';
}
