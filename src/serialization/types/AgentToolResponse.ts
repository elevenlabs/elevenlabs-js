import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentToolResponseRequest,
  agentToolResponseResponse,
} from '../../api/types/AgentToolResponse';
import type { AgentToolResponseAgentToolResponse } from './AgentToolResponseAgentToolResponse';
import type { AgentToolResponseType } from './AgentToolResponseType';

export const AgentToolResponse: core.serialization.Schema<
  AgentToolResponse.Raw,
  ElevenLabs.AgentToolResponse
> = agentToolResponseResponse;

export declare namespace AgentToolResponse {
  export interface Raw {
    agent_tool_response: AgentToolResponseAgentToolResponse.Raw;
    type?: AgentToolResponseType.Raw | null;
  }
}
