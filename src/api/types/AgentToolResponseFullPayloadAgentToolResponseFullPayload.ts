import * as core from '../../core';
import {
  AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus,
  agentToolResponseFullPayloadAgentToolResponseFullPayloadStatus,
} from './AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus';

export interface AgentToolResponseFullPayloadAgentToolResponseFullPayload {
  toolName: string;
  toolCallId: string;
  toolType: string;
  isError: boolean;
  isBlocked?: boolean;
  eventId: number;
  isCalled: boolean;
  fullToolResult: string;
  truncated?: boolean;
  /** Tool call status derived from execution flags. */
  status?: AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus;
}
/**
 * zurg schema for the AgentToolResponseFullPayloadAgentToolResponseFullPayload model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponseFullPayloadAgentToolResponseFullPayload: core.serialization.Schema<
  any,
  AgentToolResponseFullPayloadAgentToolResponseFullPayload
> = core.serialization.object({
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolType: core.serialization.property('tool_type', core.serialization.string()),
  isError: core.serialization.property('is_error', core.serialization.boolean()),
  isBlocked: core.serialization.property('is_blocked', core.serialization.boolean().optional()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  isCalled: core.serialization.property('is_called', core.serialization.boolean()),
  fullToolResult: core.serialization.property('full_tool_result', core.serialization.string()),
  truncated: core.serialization.boolean().optional(),
  status: core.serialization
    .lazy(() => agentToolResponseFullPayloadAgentToolResponseFullPayloadStatus)
    .optional(),
});
export const agentToolResponseFullPayloadAgentToolResponseFullPayloadResponse =
  agentToolResponseFullPayloadAgentToolResponseFullPayload;
export const agentToolResponseFullPayloadAgentToolResponseFullPayloadRequest =
  agentToolResponseFullPayloadAgentToolResponseFullPayload;
