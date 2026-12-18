import * as core from '../../core';
import { McpToolApprovalResultType, mcpToolApprovalResultType } from './McpToolApprovalResultType';

export interface McpToolApprovalResult {
  type?: McpToolApprovalResultType;
  /** The ID of the tool call this approval responds to. */
  toolCallId: string;
  /** Whether the user approved the tool call. */
  isApproved: boolean;
}
/**
 * zurg schema for the McpToolApprovalResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolApprovalResult: core.serialization.Schema<any, McpToolApprovalResult> =
  core.serialization.object({
    type: core.serialization.lazy(() => mcpToolApprovalResultType).optional(),
    toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
    isApproved: core.serialization.property('is_approved', core.serialization.boolean()),
  });
export const mcpToolApprovalResultResponse = mcpToolApprovalResult;
export const mcpToolApprovalResultRequest = mcpToolApprovalResult;
