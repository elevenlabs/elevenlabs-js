import * as core from '../../core';

export interface CreateAgentTestResponseModel {
  id: string;
}
/**
 * zurg schema for the CreateAgentTestResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentTestResponseModel: core.serialization.Schema<
  any,
  CreateAgentTestResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
});
export const createAgentTestResponseModelResponse = createAgentTestResponseModel;
export const createAgentTestResponseModelRequest = createAgentTestResponseModel;
