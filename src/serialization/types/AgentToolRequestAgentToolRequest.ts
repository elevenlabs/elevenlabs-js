import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolRequestAgentToolRequestRequest,
  agentToolRequestAgentToolRequestResponse,
} from '../../api/types/AgentToolRequestAgentToolRequest';

export const AgentToolRequestAgentToolRequest: core.serialization.Schema<
  AgentToolRequestAgentToolRequest.Raw,
  ElevenLabs.AgentToolRequestAgentToolRequest
> = agentToolRequestAgentToolRequestResponse;

export declare namespace AgentToolRequestAgentToolRequest {
  export interface Raw {
    tool_name: string;
    tool_call_id: string;
    tool_type: string;
    event_id: number;
    expects_response: boolean;
    disable_interruptions: boolean;
    response_timeout_secs: number;
    execution_mode: string;
  }
}
