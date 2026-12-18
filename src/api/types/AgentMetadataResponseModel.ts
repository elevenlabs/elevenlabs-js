import * as core from '../../core';

export interface AgentMetadataResponseModel {
  /** The creation time of the agent in unix seconds */
  createdAtUnixSecs: number;
  /** The last update time of the agent in unix seconds */
  updatedAtUnixSecs: number;
}
/**
 * zurg schema for the AgentMetadataResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentMetadataResponseModel: core.serialization.Schema<
  any,
  AgentMetadataResponseModel
> = core.serialization.object({
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  updatedAtUnixSecs: core.serialization.property(
    'updated_at_unix_secs',
    core.serialization.number(),
  ),
});
export const agentMetadataResponseModelResponse = agentMetadataResponseModel;
export const agentMetadataResponseModelRequest = agentMetadataResponseModel;
