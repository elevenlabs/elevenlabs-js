import * as core from '../../core';
import {
  McpConnectionStatusMcpConnectionStatusIntegrationsItem,
  mcpConnectionStatusMcpConnectionStatusIntegrationsItem,
} from './McpConnectionStatusMcpConnectionStatusIntegrationsItem';

/**
 * MCP connection status with array of integration statuses.
 */
export interface McpConnectionStatusMcpConnectionStatus {
  integrations?: McpConnectionStatusMcpConnectionStatusIntegrationsItem[];
}
/**
 * zurg schema for the McpConnectionStatusMcpConnectionStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpConnectionStatusMcpConnectionStatus: core.serialization.Schema<
  any,
  McpConnectionStatusMcpConnectionStatus
> = core.serialization.object({
  integrations: core.serialization
    .list(core.serialization.lazy(() => mcpConnectionStatusMcpConnectionStatusIntegrationsItem))
    .optional(),
});
export const mcpConnectionStatusMcpConnectionStatusResponse =
  mcpConnectionStatusMcpConnectionStatus;
export const mcpConnectionStatusMcpConnectionStatusRequest = mcpConnectionStatusMcpConnectionStatus;
