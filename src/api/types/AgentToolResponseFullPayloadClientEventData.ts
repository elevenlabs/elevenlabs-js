import * as core from '../../core';
import { AgentToolResponseStatus, agentToolResponseStatus } from './AgentToolResponseStatus';

export interface AgentToolResponseFullPayloadClientEventData {
  toolName: string;
  toolCallId: string;
  toolType: string;
  isError: boolean;
  isBlocked?: boolean;
  eventId: number;
  isCalled: boolean;
  fullToolResult: string;
  truncated?: boolean;
  status?: AgentToolResponseStatus;
}
/**
 * zurg schema for the AgentToolResponseFullPayloadClientEventData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentToolResponseFullPayloadClientEventData: core.serialization.Schema<
  any,
  AgentToolResponseFullPayloadClientEventData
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
  status: core.serialization.lazy(() => agentToolResponseStatus).optional(),
});
export const agentToolResponseFullPayloadClientEventDataResponse =
  agentToolResponseFullPayloadClientEventData;
export const agentToolResponseFullPayloadClientEventDataRequest =
  agentToolResponseFullPayloadClientEventData;
