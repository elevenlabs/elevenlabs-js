import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listAgentProceduresParamsSmbToolType } from '../../api/types/ListAgentProceduresParamsSmbToolType';

export const ListAgentProceduresParamsSmbToolType: core.serialization.Schema<
  ListAgentProceduresParamsSmbToolType.Raw,
  ElevenLabs.ListAgentProceduresParamsSmbToolType
> = listAgentProceduresParamsSmbToolType;

export declare namespace ListAgentProceduresParamsSmbToolType {
  export type Raw = 'list_agent_procedures';
}
