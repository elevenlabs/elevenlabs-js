import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallClientEventLoadingDataRequest,
  mcpToolCallClientEventLoadingDataResponse,
} from '../../api/types/McpToolCallClientEventLoadingData';

export const McpToolCallClientEventLoadingData: core.serialization.Schema<
  McpToolCallClientEventLoadingData.Raw,
  ElevenLabs.McpToolCallClientEventLoadingData
> = mcpToolCallClientEventLoadingDataResponse;

export declare namespace McpToolCallClientEventLoadingData {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
  }
}
