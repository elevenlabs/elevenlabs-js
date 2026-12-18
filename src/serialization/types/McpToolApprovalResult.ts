import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolApprovalResultRequest,
  mcpToolApprovalResultResponse,
} from '../../api/types/McpToolApprovalResult';
import type { McpToolApprovalResultType } from './McpToolApprovalResultType';

export const McpToolApprovalResult: core.serialization.Schema<
  McpToolApprovalResult.Raw,
  ElevenLabs.McpToolApprovalResult
> = mcpToolApprovalResultResponse;

export declare namespace McpToolApprovalResult {
  export interface Raw {
    type?: McpToolApprovalResultType.Raw | null;
    tool_call_id: string;
    is_approved: boolean;
  }
}
