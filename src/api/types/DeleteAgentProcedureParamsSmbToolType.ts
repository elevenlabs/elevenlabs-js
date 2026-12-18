import * as core from '../../core';

export const DeleteAgentProcedureParamsSmbToolType = {
  DeleteAgentProcedure: 'delete_agent_procedure',
} as const;

export type DeleteAgentProcedureParamsSmbToolType =
  (typeof DeleteAgentProcedureParamsSmbToolType)[keyof typeof DeleteAgentProcedureParamsSmbToolType];

export const deleteAgentProcedureParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteAgentProcedureParamsSmbToolType
> = core.serialization.stringLiteral('delete_agent_procedure');
