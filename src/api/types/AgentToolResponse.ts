import * as core from '../../core';
import {
  AgentToolResponseAgentToolResponse,
  agentToolResponseAgentToolResponse,
} from './AgentToolResponseAgentToolResponse';
import { AgentToolResponseType, agentToolResponseType } from './AgentToolResponseType';

export interface AgentToolResponse {
  agentToolResponse: AgentToolResponseAgentToolResponse;
  type?: AgentToolResponseType;
}
/**
 * zurg schema for the AgentToolResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponse: core.serialization.Schema<any, AgentToolResponse> =
  core.serialization.object({
    agentToolResponse: core.serialization.property(
      'agent_tool_response',
      core.serialization.lazy(() => agentToolResponseAgentToolResponse),
    ),
    type: core.serialization.lazy(() => agentToolResponseType).optional(),
  });
export const agentToolResponseResponse = agentToolResponse;
export const agentToolResponseRequest = agentToolResponse;
