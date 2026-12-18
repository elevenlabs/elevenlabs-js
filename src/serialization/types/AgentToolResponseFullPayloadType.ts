import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentToolResponseFullPayloadType } from '../../api/types/AgentToolResponseFullPayloadType';

export const AgentToolResponseFullPayloadType: core.serialization.Schema<
  AgentToolResponseFullPayloadType.Raw,
  ElevenLabs.AgentToolResponseFullPayloadType
> = agentToolResponseFullPayloadType;

export declare namespace AgentToolResponseFullPayloadType {
  export type Raw = 'agent_tool_response_full_payload';
}
