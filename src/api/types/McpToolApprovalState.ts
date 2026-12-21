import * as core from '../../core';

export const McpToolApprovalState = {
  UpToDate: 'up_to_date',
  NeedsReview: 'needs_review',
  NotApproved: 'not_approved',
} as const;

export type McpToolApprovalState = (typeof McpToolApprovalState)[keyof typeof McpToolApprovalState];

export const mcpToolApprovalState: core.serialization.Schema<any, McpToolApprovalState> =
  core.serialization.enum_(['up_to_date', 'needs_review', 'not_approved']);
