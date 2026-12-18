import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolCallClientEventAwaitingApprovalDataRequest,
  mcpToolCallClientEventAwaitingApprovalDataResponse,
} from '../../api/types/McpToolCallClientEventAwaitingApprovalData';

export const McpToolCallClientEventAwaitingApprovalData: core.serialization.Schema<
  McpToolCallClientEventAwaitingApprovalData.Raw,
  ElevenLabs.McpToolCallClientEventAwaitingApprovalData
> = mcpToolCallClientEventAwaitingApprovalDataResponse;

export declare namespace McpToolCallClientEventAwaitingApprovalData {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    approval_timeout_secs?: number | null;
  }
}
