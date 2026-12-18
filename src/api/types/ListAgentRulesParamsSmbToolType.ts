import * as core from '../../core';

export const ListAgentRulesParamsSmbToolType = {
  ListAgentRules: 'list_agent_rules',
} as const;

export type ListAgentRulesParamsSmbToolType =
  (typeof ListAgentRulesParamsSmbToolType)[keyof typeof ListAgentRulesParamsSmbToolType];

export const listAgentRulesParamsSmbToolType: core.serialization.Schema<
  any,
  ListAgentRulesParamsSmbToolType
> = core.serialization.stringLiteral('list_agent_rules');
