import * as core from '../../core';

export const McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType = {
  McpServer: 'mcp_server',
  McpIntegration: 'mcp_integration',
} as const;

export type McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType =
  (typeof McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType)[keyof typeof McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType];

export const mcpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType: core.serialization.Schema<
  any,
  McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType
> = core.serialization.enum_(['mcp_server', 'mcp_integration']);
