import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateAgentProcedureParamsRequest,
  updateAgentProcedureParamsResponse,
} from '../../api/types/UpdateAgentProcedureParams';
import type { UpdateAgentProcedureParamsSmbToolType } from './UpdateAgentProcedureParamsSmbToolType';

export const UpdateAgentProcedureParams: core.serialization.Schema<
  UpdateAgentProcedureParams.Raw,
  ElevenLabs.UpdateAgentProcedureParams
> = updateAgentProcedureParamsResponse;

export declare namespace UpdateAgentProcedureParams {
  export interface Raw {
    smb_tool_type?: UpdateAgentProcedureParamsSmbToolType.Raw | null;
  }
}
