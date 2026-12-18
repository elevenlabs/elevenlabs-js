import * as core from '../../core';
import { Tool, tool } from './Tool';
import { McpToolApprovalStatus, mcpToolApprovalStatus } from './McpToolApprovalStatus';

/**
 * Response model for testing tools available on an MCP server.
 */
export interface ListMcpToolsResponseModel {
  /** Indicates if the operation was successful. */
  success: boolean;
  /** A list of tools available on the MCP server. */
  tools: Tool[];
  /** Derived approval states for currently discovered tools. Populated only for persisted MCP servers using per-tool approval; otherwise empty. */
  toolApprovalStatuses?: McpToolApprovalStatus[];
  /** Error message if the operation was not successful. */
  errorMessage?: string;
}
/**
 * zurg schema for the ListMcpToolsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listMcpToolsResponseModel: core.serialization.Schema<any, ListMcpToolsResponseModel> =
  core.serialization.object({
    success: core.serialization.boolean(),
    tools: core.serialization.list(core.serialization.lazy(() => tool)),
    toolApprovalStatuses: core.serialization.property(
      'tool_approval_statuses',
      core.serialization.list(core.serialization.lazy(() => mcpToolApprovalStatus)).optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
  });
export const listMcpToolsResponseModelResponse = listMcpToolsResponseModel;
export const listMcpToolsResponseModelRequest = listMcpToolsResponseModel;
