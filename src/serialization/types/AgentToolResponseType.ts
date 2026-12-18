import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentToolResponseType } from '../../api/types/AgentToolResponseType';

export const AgentToolResponseType: core.serialization.Schema<
  AgentToolResponseType.Raw,
  ElevenLabs.AgentToolResponseType
> = agentToolResponseType;

export declare namespace AgentToolResponseType {
  export type Raw = 'agent_tool_response';
}
