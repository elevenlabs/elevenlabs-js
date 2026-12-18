import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mcpToolApprovalResultType } from '../../api/types/McpToolApprovalResultType';

export const McpToolApprovalResultType: core.serialization.Schema<
  McpToolApprovalResultType.Raw,
  ElevenLabs.McpToolApprovalResultType
> = mcpToolApprovalResultType;

export declare namespace McpToolApprovalResultType {
  export type Raw = 'mcp_tool_approval_result';
}
