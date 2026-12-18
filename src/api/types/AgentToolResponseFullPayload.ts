import * as core from '../../core';
import {
  AgentToolResponseFullPayloadAgentToolResponseFullPayload,
  agentToolResponseFullPayloadAgentToolResponseFullPayload,
} from './AgentToolResponseFullPayloadAgentToolResponseFullPayload';
import {
  AgentToolResponseFullPayloadType,
  agentToolResponseFullPayloadType,
} from './AgentToolResponseFullPayloadType';

export interface AgentToolResponseFullPayload {
  agentToolResponseFullPayload: AgentToolResponseFullPayloadAgentToolResponseFullPayload;
  type?: AgentToolResponseFullPayloadType;
}
/**
 * zurg schema for the AgentToolResponseFullPayload model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponseFullPayload: core.serialization.Schema<
  any,
  AgentToolResponseFullPayload
> = core.serialization.object({
  agentToolResponseFullPayload: core.serialization.property(
    'agent_tool_response_full_payload',
    core.serialization.lazy(() => agentToolResponseFullPayloadAgentToolResponseFullPayload),
  ),
  type: core.serialization.lazy(() => agentToolResponseFullPayloadType).optional(),
});
export const agentToolResponseFullPayloadResponse = agentToolResponseFullPayload;
export const agentToolResponseFullPayloadRequest = agentToolResponseFullPayload;
