import * as core from '../../core';

export interface McpToolCallClientEventLoadingData {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
}
/**
 * zurg schema for the McpToolCallClientEventLoadingData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolCallClientEventLoadingData: core.serialization.Schema<
  any,
  McpToolCallClientEventLoadingData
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
});
export const mcpToolCallClientEventLoadingDataResponse = mcpToolCallClientEventLoadingData;
export const mcpToolCallClientEventLoadingDataRequest = mcpToolCallClientEventLoadingData;
