import * as core from '../../../../../../core';
import {
  McpServerConfigInput,
  mcpServerConfigInput,
} from '../../../../../types/McpServerConfigInput';

/**
 * Request model for creating/updating an MCP Server configuration.
 */
export interface McpServerRequestModel {
  config: McpServerConfigInput;
}
/**
 * zurg schema for the McpServerRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpServerRequestModel: core.serialization.Schema<any, McpServerRequestModel> =
  core.serialization.object({
    config: core.serialization.lazy(() => mcpServerConfigInput),
  });
export const mcpServerRequestModelResponse = mcpServerRequestModel;
export const mcpServerRequestModelRequest = mcpServerRequestModel;
