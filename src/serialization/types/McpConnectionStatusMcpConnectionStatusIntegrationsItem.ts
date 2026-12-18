import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpConnectionStatusMcpConnectionStatusIntegrationsItemRequest,
  mcpConnectionStatusMcpConnectionStatusIntegrationsItemResponse,
} from '../../api/types/McpConnectionStatusMcpConnectionStatusIntegrationsItem';
import type { McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType } from './McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType';

export const McpConnectionStatusMcpConnectionStatusIntegrationsItem: core.serialization.Schema<
  McpConnectionStatusMcpConnectionStatusIntegrationsItem.Raw,
  ElevenLabs.McpConnectionStatusMcpConnectionStatusIntegrationsItem
> = mcpConnectionStatusMcpConnectionStatusIntegrationsItemResponse;

export declare namespace McpConnectionStatusMcpConnectionStatusIntegrationsItem {
  export interface Raw {
    integration_id: string;
    integration_type: McpConnectionStatusMcpConnectionStatusIntegrationsItemIntegrationType.Raw;
    is_connected: boolean;
    tool_count?: number | null;
  }
}
