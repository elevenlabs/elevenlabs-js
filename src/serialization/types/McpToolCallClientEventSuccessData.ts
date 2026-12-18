import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallClientEventSuccessDataRequest,
  mcpToolCallClientEventSuccessDataResponse,
} from '../../api/types/McpToolCallClientEventSuccessData';

export const McpToolCallClientEventSuccessData: core.serialization.Schema<
  McpToolCallClientEventSuccessData.Raw,
  ElevenLabs.McpToolCallClientEventSuccessData
> = mcpToolCallClientEventSuccessDataResponse;

export declare namespace McpToolCallClientEventSuccessData {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    result: Record<string, unknown>[];
  }
}
