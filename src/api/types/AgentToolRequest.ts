import * as core from '../../core';
import {
  AgentToolRequestAgentToolRequest,
  agentToolRequestAgentToolRequest,
} from './AgentToolRequestAgentToolRequest';
import { AgentToolRequestType, agentToolRequestType } from './AgentToolRequestType';

export interface AgentToolRequest {
  agentToolRequest: AgentToolRequestAgentToolRequest;
  type?: AgentToolRequestType;
}
/**
 * zurg schema for the AgentToolRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolRequest: core.serialization.Schema<any, AgentToolRequest> =
  core.serialization.object({
    agentToolRequest: core.serialization.property(
      'agent_tool_request',
      core.serialization.lazy(() => agentToolRequestAgentToolRequest),
    ),
    type: core.serialization.lazy(() => agentToolRequestType).optional(),
  });
export const agentToolRequestResponse = agentToolRequest;
export const agentToolRequestRequest = agentToolRequest;
