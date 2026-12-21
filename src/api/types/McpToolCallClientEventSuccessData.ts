import * as core from '../../core';

export interface McpToolCallClientEventSuccessData {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  result: Record<string, unknown>[];
}
/**
 * zurg schema for the McpToolCallClientEventSuccessData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolCallClientEventSuccessData: core.serialization.Schema<
  any,
  McpToolCallClientEventSuccessData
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
  result: core.serialization.list(
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  ),
});
export const mcpToolCallClientEventSuccessDataResponse = mcpToolCallClientEventSuccessData;
export const mcpToolCallClientEventSuccessDataRequest = mcpToolCallClientEventSuccessData;
