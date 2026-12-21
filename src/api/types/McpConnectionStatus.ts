import * as core from '../../core';
import {
  McpConnectionStatusMcpConnectionStatus,
  mcpConnectionStatusMcpConnectionStatus,
} from './McpConnectionStatusMcpConnectionStatus';
import { McpConnectionStatusType, mcpConnectionStatusType } from './McpConnectionStatusType';

export interface McpConnectionStatus {
  /** MCP connection status with array of integration statuses. */
  mcpConnectionStatus: McpConnectionStatusMcpConnectionStatus;
  type?: McpConnectionStatusType;
}
/**
 * zurg schema for the McpConnectionStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpConnectionStatus: core.serialization.Schema<any, McpConnectionStatus> =
  core.serialization.object({
    mcpConnectionStatus: core.serialization.property(
      'mcp_connection_status',
      core.serialization.lazy(() => mcpConnectionStatusMcpConnectionStatus),
    ),
    type: core.serialization.lazy(() => mcpConnectionStatusType).optional(),
  });
export const mcpConnectionStatusResponse = mcpConnectionStatus;
export const mcpConnectionStatusRequest = mcpConnectionStatus;
