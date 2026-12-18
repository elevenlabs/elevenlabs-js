import * as core from '../../core';

export const McpConnectionStatusType = {
  McpConnectionStatus: 'mcp_connection_status',
} as const;

export type McpConnectionStatusType =
  (typeof McpConnectionStatusType)[keyof typeof McpConnectionStatusType];

export const mcpConnectionStatusType: core.serialization.Schema<any, McpConnectionStatusType> =
  core.serialization.stringLiteral('mcp_connection_status');
