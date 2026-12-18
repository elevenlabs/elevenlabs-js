import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType } from '../../api/types/McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType';

export const McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType: core.serialization.Schema<
  McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType.Raw,
  ElevenLabs.McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType
> = mcpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType;

export declare namespace McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType {
  export type Raw = 'mcp_server' | 'mcp_integration';
}
