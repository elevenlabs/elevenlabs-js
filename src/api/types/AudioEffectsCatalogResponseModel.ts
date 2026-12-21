import * as core from '../../core';
import {
  AudioEffectsFilterPresetResponseModel,
  audioEffectsFilterPresetResponseModel,
} from './AudioEffectsFilterPresetResponseModel';
import {
  AudioEffectsEnvironmentResponseModel,
  audioEffectsEnvironmentResponseModel,
} from './AudioEffectsEnvironmentResponseModel';
import {
  AudioEffectsBackgroundNoiseResponseModel,
  audioEffectsBackgroundNoiseResponseModel,
} from './AudioEffectsBackgroundNoiseResponseModel';

export interface AudioEffectsCatalogResponseModel {
  filterPresets: AudioEffectsFilterPresetResponseModel[];
  environments: AudioEffectsEnvironmentResponseModel[];
  backgroundNoises: AudioEffectsBackgroundNoiseResponseModel[];
}
/**
 * zurg schema for the AudioEffectsCatalogResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioEffectsCatalogResponseModel: core.serialization.Schema<
  any,
  AudioEffectsCatalogResponseModel
> = core.serialization.object({
  filterPresets: core.serialization.property(
    'filter_presets',
    core.serialization.list(core.serialization.lazy(() => audioEffectsFilterPresetResponseModel)),
  ),
  environments: core.serialization.list(
    core.serialization.lazy(() => audioEffectsEnvironmentResponseModel),
  ),
  backgroundNoises: core.serialization.property(
    'background_noises',
    core.serialization.list(
      core.serialization.lazy(() => audioEffectsBackgroundNoiseResponseModel),
    ),
  ),
});
export const audioEffectsCatalogResponseModelResponse = audioEffectsCatalogResponseModel;
export const audioEffectsCatalogResponseModelRequest = audioEffectsCatalogResponseModel;
