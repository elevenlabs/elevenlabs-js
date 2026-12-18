import * as core from '../../core';

export const McpToolCallType = {
  McpToolCall: 'mcp_tool_call',
} as const;

export type McpToolCallType = (typeof McpToolCallType)[keyof typeof McpToolCallType];

export const mcpToolCallType: core.serialization.Schema<any, McpToolCallType> =
  core.serialization.stringLiteral('mcp_tool_call');
