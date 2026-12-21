import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteAgentRuleParamsSmbToolType } from '../../api/types/DeleteAgentRuleParamsSmbToolType';

export const DeleteAgentRuleParamsSmbToolType: core.serialization.Schema<
  DeleteAgentRuleParamsSmbToolType.Raw,
  ElevenLabs.DeleteAgentRuleParamsSmbToolType
> = deleteAgentRuleParamsSmbToolType;

export declare namespace DeleteAgentRuleParamsSmbToolType {
  export type Raw = 'delete_agent_rule';
}
