import * as core from '../../core';

export interface AgentToolRequestAgentToolRequest {
  toolName: string;
  toolCallId: string;
  toolType: string;
  eventId: number;
  expectsResponse: boolean;
  disableInterruptions: boolean;
  responseTimeoutSecs: number;
  executionMode: string;
}
/**
 * zurg schema for the AgentToolRequestAgentToolRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolRequestAgentToolRequest: core.serialization.Schema<
  any,
  AgentToolRequestAgentToolRequest
> = core.serialization.object({
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolType: core.serialization.property('tool_type', core.serialization.string()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  expectsResponse: core.serialization.property('expects_response', core.serialization.boolean()),
  disableInterruptions: core.serialization.property(
    'disable_interruptions',
    core.serialization.boolean(),
  ),
  responseTimeoutSecs: core.serialization.property(
    'response_timeout_secs',
    core.serialization.number(),
  ),
  executionMode: core.serialization.property('execution_mode', core.serialization.string()),
});
export const agentToolRequestAgentToolRequestResponse = agentToolRequestAgentToolRequest;
export const agentToolRequestAgentToolRequestRequest = agentToolRequestAgentToolRequest;
