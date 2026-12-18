import * as core from '../../core';

export interface McpToolCallClientEventAwaitingApprovalData {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  /** Timeout in seconds for user approval */
  approvalTimeoutSecs?: number;
}
/**
 * zurg schema for the McpToolCallClientEventAwaitingApprovalData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolCallClientEventAwaitingApprovalData: core.serialization.Schema<
  any,
  McpToolCallClientEventAwaitingApprovalData
> = core.serialization.object({
  serviceId: core.serialization.property('service_id', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolDescription: core.serialization.property(
    'tool_description',
    core.serialization.string().optional(),
  ),
  parameters: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  timestamp: core.serialization.string().optional(),
  approvalTimeoutSecs: core.serialization.property(
    'approval_timeout_secs',
    core.serialization.number().optional(),
  ),
});
export const mcpToolCallClientEventAwaitingApprovalDataResponse =
  mcpToolCallClientEventAwaitingApprovalData;
export const mcpToolCallClientEventAwaitingApprovalDataRequest =
  mcpToolCallClientEventAwaitingApprovalData;
