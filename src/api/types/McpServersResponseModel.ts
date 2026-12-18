import * as core from '../../core';
import { McpServerResponseModel, mcpServerResponseModel } from './McpServerResponseModel';

/**
 * Response model for a list of MCP Server configurations.
 */
export interface McpServersResponseModel {
  mcpServers: McpServerResponseModel[];
}
/**
 * zurg schema for the McpServersResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpServersResponseModel: core.serialization.Schema<any, McpServersResponseModel> =
  core.serialization.object({
    mcpServers: core.serialization.property(
      'mcp_servers',
      core.serialization.list(core.serialization.lazy(() => mcpServerResponseModel)),
    ),
  });
export const mcpServersResponseModelResponse = mcpServersResponseModel;
export const mcpServersResponseModelRequest = mcpServersResponseModel;
