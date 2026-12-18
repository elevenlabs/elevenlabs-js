import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpConnectionStatusRequest,
  mcpConnectionStatusResponse,
} from '../../api/types/McpConnectionStatus';
import type { McpConnectionStatusMcpConnectionStatus } from './McpConnectionStatusMcpConnectionStatus';
import type { McpConnectionStatusType } from './McpConnectionStatusType';

export const McpConnectionStatus: core.serialization.Schema<
  McpConnectionStatus.Raw,
  ElevenLabs.McpConnectionStatus
> = mcpConnectionStatusResponse;

export declare namespace McpConnectionStatus {
  export interface Raw {
    mcp_connection_status: McpConnectionStatusMcpConnectionStatus.Raw;
    type?: McpConnectionStatusType.Raw | null;
  }
}
