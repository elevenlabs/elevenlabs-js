import * as core from '../../core';

export const ListAgentProceduresParamsSmbToolType = {
  ListAgentProcedures: 'list_agent_procedures',
} as const;

export type ListAgentProceduresParamsSmbToolType =
  (typeof ListAgentProceduresParamsSmbToolType)[keyof typeof ListAgentProceduresParamsSmbToolType];

export const listAgentProceduresParamsSmbToolType: core.serialization.Schema<
  any,
  ListAgentProceduresParamsSmbToolType
> = core.serialization.stringLiteral('list_agent_procedures');
