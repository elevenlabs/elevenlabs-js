import * as core from '../../core';

export const DeleteAgentRuleParamsSmbToolType = {
  DeleteAgentRule: 'delete_agent_rule',
} as const;

export type DeleteAgentRuleParamsSmbToolType =
  (typeof DeleteAgentRuleParamsSmbToolType)[keyof typeof DeleteAgentRuleParamsSmbToolType];

export const deleteAgentRuleParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteAgentRuleParamsSmbToolType
> = core.serialization.stringLiteral('delete_agent_rule');
