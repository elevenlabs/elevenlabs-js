import * as core from '../../core';

export interface AudioEffectsFilterPresetResponseModel {
  /** Value for `audio_effects.filter_preset_id`. */
  filterPresetId: string;
  /** Display name. */
  name: string;
  /** What the preset sounds like. */
  description?: string;
}
/**
 * zurg schema for the AudioEffectsFilterPresetResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioEffectsFilterPresetResponseModel: core.serialization.Schema<
  any,
  AudioEffectsFilterPresetResponseModel
> = core.serialization.object({
  filterPresetId: core.serialization.property('filter_preset_id', core.serialization.string()),
  name: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const audioEffectsFilterPresetResponseModelResponse = audioEffectsFilterPresetResponseModel;
export const audioEffectsFilterPresetResponseModelRequest = audioEffectsFilterPresetResponseModel;
