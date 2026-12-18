import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpConnectionStatusMcpConnectionStatusIntegrationsItem } from '../../api/types/McpConnectionStatusMcpConnectionStatusIntegrationsItem';
import type { McpConnectionStatusMcpConnectionStatusIntegrationsItem } from './McpConnectionStatusMcpConnectionStatusIntegrationsItem';

export const McpConnectionStatusMcpConnectionStatusIntegrations: core.serialization.Schema<
  McpConnectionStatusMcpConnectionStatusIntegrations.Raw,
  ElevenLabs.McpConnectionStatusMcpConnectionStatusIntegrations
> = core.serialization.list(
  core.serialization.lazy(() => mcpConnectionStatusMcpConnectionStatusIntegrationsItem),
);

export declare namespace McpConnectionStatusMcpConnectionStatusIntegrations {
  export type Raw = McpConnectionStatusMcpConnectionStatusIntegrationsItem.Raw[];
}
