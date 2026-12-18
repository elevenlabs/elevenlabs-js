import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listAgentRulesParamsSmbToolType } from '../../api/types/ListAgentRulesParamsSmbToolType';

export const ListAgentRulesParamsSmbToolType: core.serialization.Schema<
  ListAgentRulesParamsSmbToolType.Raw,
  ElevenLabs.ListAgentRulesParamsSmbToolType
> = listAgentRulesParamsSmbToolType;

export declare namespace ListAgentRulesParamsSmbToolType {
  export type Raw = 'list_agent_rules';
}
