import * as core from '../../core';

export const McpToolApprovalResultType = {
  McpToolApprovalResult: 'mcp_tool_approval_result',
} as const;

export type McpToolApprovalResultType =
  (typeof McpToolApprovalResultType)[keyof typeof McpToolApprovalResultType];

export const mcpToolApprovalResultType: core.serialization.Schema<any, McpToolApprovalResultType> =
  core.serialization.stringLiteral('mcp_tool_approval_result');
