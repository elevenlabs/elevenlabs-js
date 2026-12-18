import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolApprovalStatusRequest,
  mcpToolApprovalStatusResponse,
} from '../../api/types/McpToolApprovalStatus';
import type { McpApprovedToolDefinition } from './McpApprovedToolDefinition';
import type { McpToolApprovalPolicy } from './McpToolApprovalPolicy';
import type { McpToolApprovalState } from './McpToolApprovalState';

export const McpToolApprovalStatus: core.serialization.Schema<
  McpToolApprovalStatus.Raw,
  ElevenLabs.McpToolApprovalStatus
> = mcpToolApprovalStatusResponse;

export declare namespace McpToolApprovalStatus {
  export interface Raw {
    tool_id: string;
    state: McpToolApprovalState.Raw;
    approval_policy?: McpToolApprovalPolicy.Raw | null;
    approved_definition?: McpApprovedToolDefinition.Raw | null;
  }
}
