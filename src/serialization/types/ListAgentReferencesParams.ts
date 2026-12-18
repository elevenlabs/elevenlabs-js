import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listAgentReferencesParamsRequest,
  listAgentReferencesParamsResponse,
} from '../../api/types/ListAgentReferencesParams';
import type { ListAgentReferencesParamsSmbToolType } from './ListAgentReferencesParamsSmbToolType';

export const ListAgentReferencesParams: core.serialization.Schema<
  ListAgentReferencesParams.Raw,
  ElevenLabs.ListAgentReferencesParams
> = listAgentReferencesParamsResponse;

export declare namespace ListAgentReferencesParams {
  export interface Raw {
    smb_tool_type?: ListAgentReferencesParamsSmbToolType.Raw | null;
  }
}
