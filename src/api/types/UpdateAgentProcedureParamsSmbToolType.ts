import * as core from '../../core';

export const UpdateAgentProcedureParamsSmbToolType = {
  UpdateAgentProcedure: 'update_agent_procedure',
} as const;

export type UpdateAgentProcedureParamsSmbToolType =
  (typeof UpdateAgentProcedureParamsSmbToolType)[keyof typeof UpdateAgentProcedureParamsSmbToolType];

export const updateAgentProcedureParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateAgentProcedureParamsSmbToolType
> = core.serialization.stringLiteral('update_agent_procedure');
