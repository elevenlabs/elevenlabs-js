import * as core from '../../core';

export const CreateAgentRuleParamsSmbToolType = {
  CreateAgentRule: 'create_agent_rule',
} as const;

export type CreateAgentRuleParamsSmbToolType =
  (typeof CreateAgentRuleParamsSmbToolType)[keyof typeof CreateAgentRuleParamsSmbToolType];

export const createAgentRuleParamsSmbToolType: core.serialization.Schema<
  any,
  CreateAgentRuleParamsSmbToolType
> = core.serialization.stringLiteral('create_agent_rule');
