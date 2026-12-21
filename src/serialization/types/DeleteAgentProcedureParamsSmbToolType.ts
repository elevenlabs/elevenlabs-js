import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteAgentProcedureParamsSmbToolType } from '../../api/types/DeleteAgentProcedureParamsSmbToolType';

export const DeleteAgentProcedureParamsSmbToolType: core.serialization.Schema<
  DeleteAgentProcedureParamsSmbToolType.Raw,
  ElevenLabs.DeleteAgentProcedureParamsSmbToolType
> = deleteAgentProcedureParamsSmbToolType;

export declare namespace DeleteAgentProcedureParamsSmbToolType {
  export type Raw = 'delete_agent_procedure';
}
