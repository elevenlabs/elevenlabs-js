import * as core from '../../core';

export interface McpToolCallClientEventFailureData {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  errorMessage: string;
}
/**
 * zurg schema for the McpToolCallClientEventFailureData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolCallClientEventFailureData: core.serialization.Schema<
  any,
  McpToolCallClientEventFailureData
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
  errorMessage: core.serialization.property('error_message', core.serialization.string()),
});
export const mcpToolCallClientEventFailureDataResponse = mcpToolCallClientEventFailureData;
export const mcpToolCallClientEventFailureDataRequest = mcpToolCallClientEventFailureData;
