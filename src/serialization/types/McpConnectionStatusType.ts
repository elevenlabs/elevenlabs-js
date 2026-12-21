import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpConnectionStatusType } from '../../api/types/McpConnectionStatusType';

export const McpConnectionStatusType: core.serialization.Schema<
  McpConnectionStatusType.Raw,
  ElevenLabs.McpConnectionStatusType
> = mcpConnectionStatusType;

export declare namespace McpConnectionStatusType {
  export type Raw = 'mcp_connection_status';
}
