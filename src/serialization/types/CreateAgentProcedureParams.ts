import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentProcedureParamsRequest,
  createAgentProcedureParamsResponse,
} from '../../api/types/CreateAgentProcedureParams';
import type { CreateAgentProcedureParamsSmbToolType } from './CreateAgentProcedureParamsSmbToolType';

export const CreateAgentProcedureParams: core.serialization.Schema<
  CreateAgentProcedureParams.Raw,
  ElevenLabs.CreateAgentProcedureParams
> = createAgentProcedureParamsResponse;

export declare namespace CreateAgentProcedureParams {
  export interface Raw {
    smb_tool_type?: CreateAgentProcedureParamsSmbToolType.Raw | null;
  }
}
