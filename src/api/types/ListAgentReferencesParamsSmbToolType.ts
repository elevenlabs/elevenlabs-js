import * as core from '../../core';

export const ListAgentReferencesParamsSmbToolType = {
  ListAgentReferences: 'list_agent_references',
} as const;

export type ListAgentReferencesParamsSmbToolType =
  (typeof ListAgentReferencesParamsSmbToolType)[keyof typeof ListAgentReferencesParamsSmbToolType];

export const listAgentReferencesParamsSmbToolType: core.serialization.Schema<
  any,
  ListAgentReferencesParamsSmbToolType
> = core.serialization.stringLiteral('list_agent_references');
