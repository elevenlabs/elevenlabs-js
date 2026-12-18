import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolRequestRequest,
  agentToolRequestResponse,
} from '../../api/types/AgentToolRequest';
import type { AgentToolRequestAgentToolRequest } from './AgentToolRequestAgentToolRequest';
import type { AgentToolRequestType } from './AgentToolRequestType';

export const AgentToolRequest: core.serialization.Schema<
  AgentToolRequest.Raw,
  ElevenLabs.AgentToolRequest
> = agentToolRequestResponse;

export declare namespace AgentToolRequest {
  export interface Raw {
    agent_tool_request: AgentToolRequestAgentToolRequest.Raw;
    type?: AgentToolRequestType.Raw | null;
  }
}
