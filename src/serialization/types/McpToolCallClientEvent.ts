import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallClientEventRequest,
  mcpToolCallClientEventResponse,
} from '../../api/types/McpToolCallClientEvent';
import type { McpToolCallClientEventMcpToolCall } from './McpToolCallClientEventMcpToolCall';

export const McpToolCallClientEvent: core.serialization.Schema<
  McpToolCallClientEvent.Raw,
  ElevenLabs.McpToolCallClientEvent
> = mcpToolCallClientEventResponse;

export declare namespace McpToolCallClientEvent {
  export interface Raw {
    mcp_tool_call: McpToolCallClientEventMcpToolCall.Raw;
  }
}
