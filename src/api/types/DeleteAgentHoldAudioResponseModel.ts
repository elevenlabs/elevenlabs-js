import * as core from '../../core';

export interface DeleteAgentHoldAudioResponseModel {
  agentId: string;
}
/**
 * zurg schema for the DeleteAgentHoldAudioResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deleteAgentHoldAudioResponseModel: core.serialization.Schema<
  any,
  DeleteAgentHoldAudioResponseModel
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
});
export const deleteAgentHoldAudioResponseModelResponse = deleteAgentHoldAudioResponseModel;
export const deleteAgentHoldAudioResponseModelRequest = deleteAgentHoldAudioResponseModel;
