import * as core from '../../core';

export interface CreateAgentResponseModel {
  /** ID of the created agent */
  agentId: string;
}
/**
 * zurg schema for the CreateAgentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentResponseModel: core.serialization.Schema<any, CreateAgentResponseModel> =
  core.serialization.object({
    agentId: core.serialization.property('agent_id', core.serialization.string()),
  });
export const createAgentResponseModelResponse = createAgentResponseModel;
export const createAgentResponseModelRequest = createAgentResponseModel;
