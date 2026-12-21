import * as core from '../../core';

export interface AudioEffectsBackgroundNoiseResponseModel {
  /** Value for `audio_effects.background_noise_id`. */
  backgroundNoiseId: string;
  /** Display name. */
  name: string;
  /** What the noise bed sounds like. */
  description?: string;
}
/**
 * zurg schema for the AudioEffectsBackgroundNoiseResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioEffectsBackgroundNoiseResponseModel: core.serialization.Schema<
  any,
  AudioEffectsBackgroundNoiseResponseModel
> = core.serialization.object({
  backgroundNoiseId: core.serialization.property(
    'background_noise_id',
    core.serialization.string(),
  ),
  name: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const audioEffectsBackgroundNoiseResponseModelResponse =
  audioEffectsBackgroundNoiseResponseModel;
export const audioEffectsBackgroundNoiseResponseModelRequest =
  audioEffectsBackgroundNoiseResponseModel;
