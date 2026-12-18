import * as core from '../../core';

/**
 * Snapshot of the MCP tool definition that was approved.
 */
export interface McpApprovedToolDefinition {
  /** The MCP server-provided tool description at approval time */
  description?: string;
  /** The MCP server-provided JSON input schema at approval time */
  inputSchema?: Record<string, unknown>;
}
/**
 * zurg schema for the McpApprovedToolDefinition model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpApprovedToolDefinition: core.serialization.Schema<any, McpApprovedToolDefinition> =
  core.serialization.object({
    description: core.serialization.string().optional(),
    inputSchema: core.serialization.property(
      'input_schema',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
  });
export const mcpApprovedToolDefinitionResponse = mcpApprovedToolDefinition;
export const mcpApprovedToolDefinitionRequest = mcpApprovedToolDefinition;
