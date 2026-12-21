import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listAgentRulesParamsRequest,
  listAgentRulesParamsResponse,
} from '../../api/types/ListAgentRulesParams';
import type { ListAgentRulesParamsSmbToolType } from './ListAgentRulesParamsSmbToolType';

export const ListAgentRulesParams: core.serialization.Schema<
  ListAgentRulesParams.Raw,
  ElevenLabs.ListAgentRulesParams
> = listAgentRulesParamsResponse;

export declare namespace ListAgentRulesParams {
  export interface Raw {
    smb_tool_type?: ListAgentRulesParamsSmbToolType.Raw | null;
  }
}
