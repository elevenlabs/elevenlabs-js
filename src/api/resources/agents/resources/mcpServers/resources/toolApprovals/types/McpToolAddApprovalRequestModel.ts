import * as core from '../../../../../../../../core';
import {
  McpToolApprovalPolicy,
  mcpToolApprovalPolicy,
} from '../../../../../../../types/McpToolApprovalPolicy';

/**
 * Request model for adding approval for a single MCP tool.
 */
export interface McpToolAddApprovalRequestModel {
  /** The name of the MCP tool */
  toolName: string;
  /** The description of the MCP tool */
  toolDescription: string;
  /** The input schema of the MCP tool (the schema defined on the MCP server before ElevenLabs does any extra processing) */
  inputSchema?: Record<string, unknown>;
  /** Defines the tool-level approval policy. */
  approvalPolicy?: McpToolApprovalPolicy;
}
/**
 * zurg schema for the McpToolAddApprovalRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolAddApprovalRequestModel: core.serialization.Schema<
  any,
  McpToolAddApprovalRequestModel
> = core.serialization.object({
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolDescription: core.serialization.property('tool_description', core.serialization.string()),
  inputSchema: core.serialization.property(
    'input_schema',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  approvalPolicy: core.serialization.property(
    'approval_policy',
    core.serialization.lazy(() => mcpToolApprovalPolicy).optional(),
  ),
});
export const mcpToolAddApprovalRequestModelResponse = mcpToolAddApprovalRequestModel;
export const mcpToolAddApprovalRequestModelRequest = mcpToolAddApprovalRequestModel;
