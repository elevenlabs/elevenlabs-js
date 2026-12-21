import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listAgentReferencesParamsSmbToolType } from '../../api/types/ListAgentReferencesParamsSmbToolType';

export const ListAgentReferencesParamsSmbToolType: core.serialization.Schema<
  ListAgentReferencesParamsSmbToolType.Raw,
  ElevenLabs.ListAgentReferencesParamsSmbToolType
> = listAgentReferencesParamsSmbToolType;

export declare namespace ListAgentReferencesParamsSmbToolType {
  export type Raw = 'list_agent_references';
}
