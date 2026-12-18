import * as core from '../../core';
import { McpServerConfigOutput, mcpServerConfigOutput } from './McpServerConfigOutput';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import {
  McpServerResponseModelDependentAgentsItem,
  mcpServerResponseModelDependentAgentsItem,
} from './McpServerResponseModelDependentAgentsItem';
import {
  McpServerMetadataResponseModel,
  mcpServerMetadataResponseModel,
} from './McpServerMetadataResponseModel';

/**
 * Response model representing an MCP Server configuration.
 */
export interface McpServerResponseModel {
  id: string;
  config: McpServerConfigOutput;
  /** The access information of the MCP Server */
  accessInfo?: ResourceAccessInfo;
  /** List of agents that depend on this MCP Server. */
  dependentAgents?: McpServerResponseModelDependentAgentsItem[];
  metadata: McpServerMetadataResponseModel;
}
/**
 * zurg schema for the McpServerResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpServerResponseModel: core.serialization.Schema<any, McpServerResponseModel> =
  core.serialization.object({
    id: core.serialization.string(),
    config: core.serialization.lazy(() => mcpServerConfigOutput),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo).optional(),
    ),
    dependentAgents: core.serialization.property(
      'dependent_agents',
      core.serialization
        .list(core.serialization.lazy(() => mcpServerResponseModelDependentAgentsItem))
        .optional(),
    ),
    metadata: core.serialization.lazy(() => mcpServerMetadataResponseModel),
  });
export const mcpServerResponseModelResponse = mcpServerResponseModel;
export const mcpServerResponseModelRequest = mcpServerResponseModel;
