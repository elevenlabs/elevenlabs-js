import * as core from '../../core';

export const CreateAgentProcedureParamsSmbToolType = {
  CreateAgentProcedure: 'create_agent_procedure',
} as const;

export type CreateAgentProcedureParamsSmbToolType =
  (typeof CreateAgentProcedureParamsSmbToolType)[keyof typeof CreateAgentProcedureParamsSmbToolType];

export const createAgentProcedureParamsSmbToolType: core.serialization.Schema<
  any,
  CreateAgentProcedureParamsSmbToolType
> = core.serialization.stringLiteral('create_agent_procedure');
