import * as core from '../../core';

export const UpdateAgentRuleParamsSmbToolType = {
  UpdateAgentRule: 'update_agent_rule',
} as const;

export type UpdateAgentRuleParamsSmbToolType =
  (typeof UpdateAgentRuleParamsSmbToolType)[keyof typeof UpdateAgentRuleParamsSmbToolType];

export const updateAgentRuleParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateAgentRuleParamsSmbToolType
> = core.serialization.stringLiteral('update_agent_rule');
