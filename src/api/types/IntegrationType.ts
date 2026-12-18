import * as core from '../../core';

export const IntegrationType = {
  McpServer: 'mcp_server',
  McpIntegration: 'mcp_integration',
} as const;

export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType];

export const integrationType: core.serialization.Schema<any, IntegrationType> =
  core.serialization.enum_(['mcp_server', 'mcp_integration']);
