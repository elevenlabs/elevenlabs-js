import * as core from '../../core';
import { McpToolApprovalPolicy, mcpToolApprovalPolicy } from './McpToolApprovalPolicy';

/**
 * Model for storing tool approval hashes for per-tool approval.
 */
export interface McpToolApprovalHash {
  /** The name of the MCP tool */
  toolName: string;
  /** SHA256 hash of the tool's parameters and description */
  toolHash: string;
  /** Defines the tool-level approval policy. */
  approvalPolicy?: McpToolApprovalPolicy;
}
/**
 * zurg schema for the McpToolApprovalHash model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolApprovalHash: core.serialization.Schema<any, McpToolApprovalHash> =
  core.serialization.object({
    toolName: core.serialization.property('tool_name', core.serialization.string()),
    toolHash: core.serialization.property('tool_hash', core.serialization.string()),
    approvalPolicy: core.serialization.property(
      'approval_policy',
      core.serialization.lazy(() => mcpToolApprovalPolicy).optional(),
    ),
  });
export const mcpToolApprovalHashResponse = mcpToolApprovalHash;
export const mcpToolApprovalHashRequest = mcpToolApprovalHash;
