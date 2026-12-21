import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentToolRequestType } from '../../api/types/AgentToolRequestType';

export const AgentToolRequestType: core.serialization.Schema<
  AgentToolRequestType.Raw,
  ElevenLabs.AgentToolRequestType
> = agentToolRequestType;

export declare namespace AgentToolRequestType {
  export type Raw = 'agent_tool_request';
}
