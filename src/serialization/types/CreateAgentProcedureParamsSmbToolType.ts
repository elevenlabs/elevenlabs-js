import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createAgentProcedureParamsSmbToolType } from '../../api/types/CreateAgentProcedureParamsSmbToolType';

export const CreateAgentProcedureParamsSmbToolType: core.serialization.Schema<
  CreateAgentProcedureParamsSmbToolType.Raw,
  ElevenLabs.CreateAgentProcedureParamsSmbToolType
> = createAgentProcedureParamsSmbToolType;

export declare namespace CreateAgentProcedureParamsSmbToolType {
  export type Raw = 'create_agent_procedure';
}
