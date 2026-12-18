import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseAgentToolResponseRequest,
  agentToolResponseAgentToolResponseResponse,
} from '../../api/types/AgentToolResponseAgentToolResponse';
import type { AgentToolResponseAgentToolResponseStatus } from './AgentToolResponseAgentToolResponseStatus';

export const AgentToolResponseAgentToolResponse: core.serialization.Schema<
  AgentToolResponseAgentToolResponse.Raw,
  ElevenLabs.AgentToolResponseAgentToolResponse
> = agentToolResponseAgentToolResponseResponse;

export declare namespace AgentToolResponseAgentToolResponse {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    tool_type: string;
    is_error: boolean;
    is_blocked?: boolean | null;
    event_id: number;
    is_called: boolean;
    status?: AgentToolResponseAgentToolResponseStatus.Raw | null;
  }
}
