import * as core from '../../core';

export interface AgentTestFolderPathSegmentResponseModel {
  id: string;
  name?: string;
}
/**
 * zurg schema for the AgentTestFolderPathSegmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentTestFolderPathSegmentResponseModel: core.serialization.Schema<
  any,
  AgentTestFolderPathSegmentResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string().optional(),
});
export const agentTestFolderPathSegmentResponseModelResponse =
  agentTestFolderPathSegmentResponseModel;
export const agentTestFolderPathSegmentResponseModelRequest =
  agentTestFolderPathSegmentResponseModel;
