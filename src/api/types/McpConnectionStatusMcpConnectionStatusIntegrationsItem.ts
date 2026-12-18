import * as core from '../../core';
import {
  McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType,
  mcpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType,
} from './McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType';

/**
 * Status of a single MCP integration/server.
 */
export interface McpConnectionStatusMcpConnectionStatusIntegrationsItem {
  integrationId: string;
  integrationType: McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType;
  isConnected: boolean;
  toolCount?: number;
}
/**
 * zurg schema for the McpConnectionStatusMcpConnectionStatusIntegrationsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpConnectionStatusMcpConnectionStatusIntegrationsItem: core.serialization.Schema<
  any,
  McpConnectionStatusMcpConnectionStatusIntegrationsItem
> = core.serialization.object({
  integrationId: core.serialization.property('integration_id', core.serialization.string()),
  integrationType: core.serialization.property(
    'integration_type',
    core.serialization.lazy(
      () => mcpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType,
    ),
  ),
  isConnected: core.serialization.property('is_connected', core.serialization.boolean()),
  toolCount: core.serialization.property('tool_count', core.serialization.number().optional()),
});
export const mcpConnectionStatusMcpConnectionStatusIntegrationsItemResponse =
  mcpConnectionStatusMcpConnectionStatusIntegrationsItem;
export const mcpConnectionStatusMcpConnectionStatusIntegrationsItemRequest =
  mcpConnectionStatusMcpConnectionStatusIntegrationsItem;
