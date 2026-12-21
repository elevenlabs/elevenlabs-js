import * as core from '../../core';
import { McpToolApprovalState, mcpToolApprovalState } from './McpToolApprovalState';
import { McpToolApprovalPolicy, mcpToolApprovalPolicy } from './McpToolApprovalPolicy';
import { McpApprovedToolDefinition, mcpApprovedToolDefinition } from './McpApprovedToolDefinition';

/**
 * Derived approval state for a currently discovered MCP tool.
 */
export interface McpToolApprovalStatus {
  /** Canonical MCP tool identifier in the form mcp:<server_id>:<tool_name> */
  toolId: string;
  /** Whether a discovered MCP tool has an approval and whether it still matches. */
  state: McpToolApprovalState;
  /** Stored execution policy. Set when the tool has an approval. */
  approvalPolicy?: McpToolApprovalPolicy;
  /** Previously approved definition, included when the tool needs review and a snapshot exists. */
  approvedDefinition?: McpApprovedToolDefinition;
}
/**
 * zurg schema for the McpToolApprovalStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolApprovalStatus: core.serialization.Schema<any, McpToolApprovalStatus> =
  core.serialization.object({
    toolId: core.serialization.property('tool_id', core.serialization.string()),
    state: core.serialization.lazy(() => mcpToolApprovalState),
    approvalPolicy: core.serialization.property(
      'approval_policy',
      core.serialization.lazy(() => mcpToolApprovalPolicy).optional(),
    ),
    approvedDefinition: core.serialization.property(
      'approved_definition',
      core.serialization.lazy(() => mcpApprovedToolDefinition).optional(),
    ),
  });
export const mcpToolApprovalStatusResponse = mcpToolApprovalStatus;
export const mcpToolApprovalStatusRequest = mcpToolApprovalStatus;
