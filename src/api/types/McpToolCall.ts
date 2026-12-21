import * as core from '../../core';
import { McpToolCallMcpToolCall, mcpToolCallMcpToolCall } from './McpToolCallMcpToolCall';
import { McpToolCallType, mcpToolCallType } from './McpToolCallType';

export interface McpToolCall {
  mcpToolCall: McpToolCallMcpToolCall;
  type?: McpToolCallType;
}
/**
 * zurg schema for the McpToolCall model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolCall: core.serialization.Schema<any, McpToolCall> = core.serialization.object({
  mcpToolCall: core.serialization.property(
    'mcp_tool_call',
    core.serialization.lazy(() => mcpToolCallMcpToolCall),
  ),
  type: core.serialization.lazy(() => mcpToolCallType).optional(),
});
export const mcpToolCallResponse = mcpToolCall;
export const mcpToolCallRequest = mcpToolCall;
