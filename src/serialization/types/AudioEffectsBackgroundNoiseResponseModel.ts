import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioEffectsBackgroundNoiseResponseModelRequest,
  audioEffectsBackgroundNoiseResponseModelResponse,
} from '../../api/types/AudioEffectsBackgroundNoiseResponseModel';

export const AudioEffectsBackgroundNoiseResponseModel: core.serialization.Schema<
  AudioEffectsBackgroundNoiseResponseModel.Raw,
  ElevenLabs.AudioEffectsBackgroundNoiseResponseModel
> = audioEffectsBackgroundNoiseResponseModelResponse;

export declare namespace AudioEffectsBackgroundNoiseResponseModel {
  export interface Raw {
    background_noise_id: string;
    name: string;
    description: string | null;
  }
}
