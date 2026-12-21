import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallClientEventFailureDataRequest,
  mcpToolCallClientEventFailureDataResponse,
} from '../../api/types/McpToolCallClientEventFailureData';

export const McpToolCallClientEventFailureData: core.serialization.Schema<
  McpToolCallClientEventFailureData.Raw,
  ElevenLabs.McpToolCallClientEventFailureData
> = mcpToolCallClientEventFailureDataResponse;

export declare namespace McpToolCallClientEventFailureData {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    error_message: string;
  }
}
