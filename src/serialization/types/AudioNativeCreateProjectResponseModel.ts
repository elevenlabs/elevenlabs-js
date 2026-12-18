import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioNativeCreateProjectResponseModelRequest,
  audioNativeCreateProjectResponseModelResponse,
} from '../../api/types/AudioNativeCreateProjectResponseModel';

export const AudioNativeCreateProjectResponseModel: core.serialization.Schema<
  AudioNativeCreateProjectResponseModel.Raw,
  ElevenLabs.AudioNativeCreateProjectResponseModel
> = audioNativeCreateProjectResponseModelResponse;

export declare namespace AudioNativeCreateProjectResponseModel {
  export interface Raw {
    project_id: string;
    converting: boolean;
    html_snippet: string;
  }
}
