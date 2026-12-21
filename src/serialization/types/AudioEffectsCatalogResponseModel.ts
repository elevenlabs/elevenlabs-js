import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioEffectsCatalogResponseModelRequest,
  audioEffectsCatalogResponseModelResponse,
} from '../../api/types/AudioEffectsCatalogResponseModel';
import type { AudioEffectsBackgroundNoiseResponseModel } from './AudioEffectsBackgroundNoiseResponseModel';
import type { AudioEffectsEnvironmentResponseModel } from './AudioEffectsEnvironmentResponseModel';
import type { AudioEffectsFilterPresetResponseModel } from './AudioEffectsFilterPresetResponseModel';

export const AudioEffectsCatalogResponseModel: core.serialization.Schema<
  AudioEffectsCatalogResponseModel.Raw,
  ElevenLabs.AudioEffectsCatalogResponseModel
> = audioEffectsCatalogResponseModelResponse;

export declare namespace AudioEffectsCatalogResponseModel {
  export interface Raw {
    filter_presets: AudioEffectsFilterPresetResponseModel.Raw[];
    environments: AudioEffectsEnvironmentResponseModel.Raw[];
    background_noises: AudioEffectsBackgroundNoiseResponseModel.Raw[];
  }
}
