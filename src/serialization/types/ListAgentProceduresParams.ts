import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listAgentProceduresParamsRequest,
  listAgentProceduresParamsResponse,
} from '../../api/types/ListAgentProceduresParams';
import type { ListAgentProceduresParamsSmbToolType } from './ListAgentProceduresParamsSmbToolType';

export const ListAgentProceduresParams: core.serialization.Schema<
  ListAgentProceduresParams.Raw,
  ElevenLabs.ListAgentProceduresParams
> = listAgentProceduresParamsResponse;

export declare namespace ListAgentProceduresParams {
  export interface Raw {
    smb_tool_type?: ListAgentProceduresParamsSmbToolType.Raw | null;
  }
}
