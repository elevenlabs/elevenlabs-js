import * as core from '../../core';
import { McpApprovalPolicy, mcpApprovalPolicy } from './McpApprovalPolicy';

/**
 * Request model for updating MCP Server approval mode.
 */
export interface McpApprovalPolicyUpdateRequestModel {
  /** Defines the MCP server-level approval policy for tool execution. */
  approvalPolicy: McpApprovalPolicy;
}
/**
 * zurg schema for the McpApprovalPolicyUpdateRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpApprovalPolicyUpdateRequestModel: core.serialization.Schema<
  any,
  McpApprovalPolicyUpdateRequestModel
> = core.serialization.object({
  approvalPolicy: core.serialization.property(
    'approval_policy',
    core.serialization.lazy(() => mcpApprovalPolicy),
  ),
});
export const mcpApprovalPolicyUpdateRequestModelResponse = mcpApprovalPolicyUpdateRequestModel;
export const mcpApprovalPolicyUpdateRequestModelRequest = mcpApprovalPolicyUpdateRequestModel;
