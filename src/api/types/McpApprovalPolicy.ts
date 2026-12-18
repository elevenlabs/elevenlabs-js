import * as core from '../../core';

export const McpApprovalPolicy = {
  AutoApproveAll: 'auto_approve_all',
  RequireApprovalAll: 'require_approval_all',
  RequireApprovalPerTool: 'require_approval_per_tool',
} as const;

export type McpApprovalPolicy = (typeof McpApprovalPolicy)[keyof typeof McpApprovalPolicy];

export const mcpApprovalPolicy: core.serialization.Schema<any, McpApprovalPolicy> =
  core.serialization.enum_([
    'auto_approve_all',
    'require_approval_all',
    'require_approval_per_tool',
  ]);
