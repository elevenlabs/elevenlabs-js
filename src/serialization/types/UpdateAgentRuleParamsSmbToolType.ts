import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateAgentRuleParamsSmbToolType } from '../../api/types/UpdateAgentRuleParamsSmbToolType';

export const UpdateAgentRuleParamsSmbToolType: core.serialization.Schema<
  UpdateAgentRuleParamsSmbToolType.Raw,
  ElevenLabs.UpdateAgentRuleParamsSmbToolType
> = updateAgentRuleParamsSmbToolType;

export declare namespace UpdateAgentRuleParamsSmbToolType {
  export type Raw = 'update_agent_rule';
}
