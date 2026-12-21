import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateAgentProcedureParamsSmbToolType } from '../../api/types/UpdateAgentProcedureParamsSmbToolType';

export const UpdateAgentProcedureParamsSmbToolType: core.serialization.Schema<
  UpdateAgentProcedureParamsSmbToolType.Raw,
  ElevenLabs.UpdateAgentProcedureParamsSmbToolType
> = updateAgentProcedureParamsSmbToolType;

export declare namespace UpdateAgentProcedureParamsSmbToolType {
  export type Raw = 'update_agent_procedure';
}
