import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpToolCallRequest, mcpToolCallResponse } from '../../api/types/McpToolCall';
import type { McpToolCallMcpToolCall } from './McpToolCallMcpToolCall';
import type { McpToolCallType } from './McpToolCallType';

export const McpToolCall: core.serialization.Schema<McpToolCall.Raw, ElevenLabs.McpToolCall> =
  mcpToolCallResponse;

export declare namespace McpToolCall {
  export interface Raw {
    mcp_tool_call: McpToolCallMcpToolCall.Raw;
    type?: McpToolCallType.Raw | null;
  }
}
