import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioEffectsEnvironmentResponseModelRequest,
  audioEffectsEnvironmentResponseModelResponse,
} from '../../api/types/AudioEffectsEnvironmentResponseModel';

export const AudioEffectsEnvironmentResponseModel: core.serialization.Schema<
  AudioEffectsEnvironmentResponseModel.Raw,
  ElevenLabs.AudioEffectsEnvironmentResponseModel
> = audioEffectsEnvironmentResponseModelResponse;

export declare namespace AudioEffectsEnvironmentResponseModel {
  export interface Raw {
    environment_id: string;
    name: string;
    description: string | null;
  }
}
