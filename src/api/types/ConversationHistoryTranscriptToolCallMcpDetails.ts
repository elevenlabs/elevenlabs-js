import * as core from '../../core';

export interface ConversationHistoryTranscriptToolCallMcpDetails {
  mcpServerId: string;
  mcpServerName: string;
  integrationType: string;
  parameters?: Record<string, string>;
  approvalPolicy: string;
  requiresApproval?: boolean;
  mcpToolName?: string;
  mcpToolDescription?: string;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallMcpDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallMcpDetails: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallMcpDetails
> = core.serialization.object({
  mcpServerId: core.serialization.property('mcp_server_id', core.serialization.string()),
  mcpServerName: core.serialization.property('mcp_server_name', core.serialization.string()),
  integrationType: core.serialization.property('integration_type', core.serialization.string()),
  parameters: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  approvalPolicy: core.serialization.property('approval_policy', core.serialization.string()),
  requiresApproval: core.serialization.property(
    'requires_approval',
    core.serialization.boolean().optional(),
  ),
  mcpToolName: core.serialization.property('mcp_tool_name', core.serialization.string().optional()),
  mcpToolDescription: core.serialization.property(
    'mcp_tool_description',
    core.serialization.string().optional(),
  ),
});
export const conversationHistoryTranscriptToolCallMcpDetailsResponse =
  conversationHistoryTranscriptToolCallMcpDetails;
export const conversationHistoryTranscriptToolCallMcpDetailsRequest =
  conversationHistoryTranscriptToolCallMcpDetails;
