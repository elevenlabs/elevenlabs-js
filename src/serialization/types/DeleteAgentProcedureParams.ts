import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteAgentProcedureParamsRequest,
  deleteAgentProcedureParamsResponse,
} from '../../api/types/DeleteAgentProcedureParams';
import type { DeleteAgentProcedureParamsSmbToolType } from './DeleteAgentProcedureParamsSmbToolType';

export const DeleteAgentProcedureParams: core.serialization.Schema<
  DeleteAgentProcedureParams.Raw,
  ElevenLabs.DeleteAgentProcedureParams
> = deleteAgentProcedureParamsResponse;

export declare namespace DeleteAgentProcedureParams {
  export interface Raw {
    smb_tool_type?: DeleteAgentProcedureParamsSmbToolType.Raw | null;
  }
}
