import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseFullPayloadRequest,
  agentToolResponseFullPayloadResponse,
} from '../../api/types/AgentToolResponseFullPayload';
import type { AgentToolResponseFullPayloadAgentToolResponseFullPayload } from './AgentToolResponseFullPayloadAgentToolResponseFullPayload';
import type { AgentToolResponseFullPayloadType } from './AgentToolResponseFullPayloadType';

export const AgentToolResponseFullPayload: core.serialization.Schema<
  AgentToolResponseFullPayload.Raw,
  ElevenLabs.AgentToolResponseFullPayload
> = agentToolResponseFullPayloadResponse;

export declare namespace AgentToolResponseFullPayload {
  export interface Raw {
    agent_tool_response_full_payload: AgentToolResponseFullPayloadAgentToolResponseFullPayload.Raw;
    type?: AgentToolResponseFullPayloadType.Raw | null;
  }
}
