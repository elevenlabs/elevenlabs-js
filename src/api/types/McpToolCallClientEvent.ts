import * as core from '../../core';
import {
  McpToolCallClientEventMcpToolCall,
  mcpToolCallClientEventMcpToolCall,
} from './McpToolCallClientEventMcpToolCall';

export interface McpToolCallClientEvent {
  mcpToolCall: McpToolCallClientEventMcpToolCall;
}
/**
 * zurg schema for the McpToolCallClientEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolCallClientEvent: core.serialization.Schema<any, McpToolCallClientEvent> =
  core.serialization.object({
    mcpToolCall: core.serialization.property(
      'mcp_tool_call',
      core.serialization.lazy(() => mcpToolCallClientEventMcpToolCall),
    ),
  });
export const mcpToolCallClientEventResponse = mcpToolCallClientEvent;
export const mcpToolCallClientEventRequest = mcpToolCallClientEvent;
