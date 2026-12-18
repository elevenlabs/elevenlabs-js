import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioEffectsFilterPresetResponseModelRequest,
  audioEffectsFilterPresetResponseModelResponse,
} from '../../api/types/AudioEffectsFilterPresetResponseModel';

export const AudioEffectsFilterPresetResponseModel: core.serialization.Schema<
  AudioEffectsFilterPresetResponseModel.Raw,
  ElevenLabs.AudioEffectsFilterPresetResponseModel
> = audioEffectsFilterPresetResponseModelResponse;

export declare namespace AudioEffectsFilterPresetResponseModel {
  export interface Raw {
    filter_preset_id: string;
    name: string;
    description: string | null;
  }
}
