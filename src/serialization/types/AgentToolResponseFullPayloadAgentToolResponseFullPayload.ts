import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest,
  agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse,
} from '../../api/types/AgentToolResponseFullPayloadAgentToolResponseFullPayload';
import type { AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus } from './AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus';

export const AgentToolResponseFullPayloadAgentToolResponseFullPayload: core.serialization.Schema<
  AgentToolResponseFullPayloadAgentToolResponseFullPayload.Raw,
  ElevenLabs.AgentToolResponseFullPayloadAgentToolResponseFullPayload
> = agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse;

export declare namespace AgentToolResponseFullPayloadAgentToolResponseFullPayload {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    tool_type: string;
    is_error: boolean;
    is_blocked?: boolean | null;
    event_id: number;
    is_called: boolean;
    full_tool_result: string;
    truncated?: boolean | null;
    status?: AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus.Raw | null;
  }
}
