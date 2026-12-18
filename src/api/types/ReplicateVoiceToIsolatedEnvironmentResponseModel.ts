import * as core from '../../core';

export interface ReplicateVoiceToIsolatedEnvironmentResponseModel {
  /** Voice ID of the replicated voice in the target residency. */
  voiceId: string;
}
/**
 * zurg schema for the ReplicateVoiceToIsolatedEnvironmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const replicateVoiceToIsolatedEnvironmentResponseModel: core.serialization.Schema<
  any,
  ReplicateVoiceToIsolatedEnvironmentResponseModel
> = core.serialization.object({
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
});
export const replicateVoiceToIsolatedEnvironmentResponseModelResponse =
  replicateVoiceToIsolatedEnvironmentResponseModel;
export const replicateVoiceToIsolatedEnvironmentResponseModelRequest =
  replicateVoiceToIsolatedEnvironmentResponseModel;
