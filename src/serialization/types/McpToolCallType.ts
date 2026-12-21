import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpToolCallType } from '../../api/types/McpToolCallType';

export const McpToolCallType: core.serialization.Schema<
  McpToolCallType.Raw,
  ElevenLabs.McpToolCallType
> = mcpToolCallType;

export declare namespace McpToolCallType {
  export type Raw = 'mcp_tool_call';
}
