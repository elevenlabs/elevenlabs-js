import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createAgentRuleParamsSmbToolType } from '../../api/types/CreateAgentRuleParamsSmbToolType';

export const CreateAgentRuleParamsSmbToolType: core.serialization.Schema<
  CreateAgentRuleParamsSmbToolType.Raw,
  ElevenLabs.CreateAgentRuleParamsSmbToolType
> = createAgentRuleParamsSmbToolType;

export declare namespace CreateAgentRuleParamsSmbToolType {
  export type Raw = 'create_agent_rule';
}
