import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpConnectionStatusMcpConnectionStatusRequest,
  mcpConnectionStatusMcpConnectionStatusResponse,
} from '../../api/types/McpConnectionStatusMcpConnectionStatus';
import type { McpConnectionStatusMcpConnectionStatusIntegrationsItem } from './McpConnectionStatusMcpConnectionStatusIntegrationsItem';

export const McpConnectionStatusMcpConnectionStatus: core.serialization.Schema<
  McpConnectionStatusMcpConnectionStatus.Raw,
  ElevenLabs.McpConnectionStatusMcpConnectionStatus
> = mcpConnectionStatusMcpConnectionStatusResponse;

export declare namespace McpConnectionStatusMcpConnectionStatus {
  export interface Raw {
    integrations?: McpConnectionStatusMcpConnectionStatusIntegrationsItem.Raw[] | null;
  }
}
