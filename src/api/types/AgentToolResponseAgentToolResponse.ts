import * as core from '../../core';
import {
  AgentToolResponseAgentToolResponseStatus,
  agentToolResponseAgentToolResponseStatus,
} from './AgentToolResponseAgentToolResponseStatus';

export interface AgentToolResponseAgentToolResponse {
  toolName: string;
  toolCallId: string;
  toolType: string;
  isError: boolean;
  isBlocked?: boolean;
  eventId: number;
  isCalled: boolean;
  /** Tool call status derived from execution flags. */
  status?: AgentToolResponseAgentToolResponseStatus;
}
/**
 * zurg schema for the AgentToolResponseAgentToolResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponseAgentToolResponse: core.serialization.Schema<
  any,
  AgentToolResponseAgentToolResponse
> = core.serialization.object({
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolType: core.serialization.property('tool_type', core.serialization.string()),
  isError: core.serialization.property('is_error', core.serialization.boolean()),
  isBlocked: core.serialization.property('is_blocked', core.serialization.boolean().optional()),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  isCalled: core.serialization.property('is_called', core.serialization.boolean()),
  status: core.serialization.lazy(() => agentToolResponseAgentToolResponseStatus).optional(),
});
export const agentToolResponseAgentToolResponseResponse = agentToolResponseAgentToolResponse;
export const agentToolResponseAgentToolResponseRequest = agentToolResponseAgentToolResponse;
