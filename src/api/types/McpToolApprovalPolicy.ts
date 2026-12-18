import * as core from '../../core';

export const McpToolApprovalPolicy = {
  AutoApproved: 'auto_approved',
  RequiresApproval: 'requires_approval',
} as const;

export type McpToolApprovalPolicy =
  (typeof McpToolApprovalPolicy)[keyof typeof McpToolApprovalPolicy];

export const mcpToolApprovalPolicy: core.serialization.Schema<any, McpToolApprovalPolicy> =
  core.serialization.enum_(['auto_approved', 'requires_approval']);
