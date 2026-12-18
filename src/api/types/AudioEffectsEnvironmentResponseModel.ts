import * as core from '../../core';

export interface AudioEffectsEnvironmentResponseModel {
  /** Value for `audio_effects.environment_id`. */
  environmentId: string;
  /** Display name. */
  name: string;
  /** What the space sounds like. */
  description?: string;
}
/**
 * zurg schema for the AudioEffectsEnvironmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioEffectsEnvironmentResponseModel: core.serialization.Schema<
  any,
  AudioEffectsEnvironmentResponseModel
> = core.serialization.object({
  environmentId: core.serialization.property('environment_id', core.serialization.string()),
  name: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const audioEffectsEnvironmentResponseModelResponse = audioEffectsEnvironmentResponseModel;
export const audioEffectsEnvironmentResponseModelRequest = audioEffectsEnvironmentResponseModel;
