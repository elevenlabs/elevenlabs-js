import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioNativeEditContentResponseModelRequest,
  audioNativeEditContentResponseModelResponse,
} from '../../api/types/AudioNativeEditContentResponseModel';

export const AudioNativeEditContentResponseModel: core.serialization.Schema<
  AudioNativeEditContentResponseModel.Raw,
  ElevenLabs.AudioNativeEditContentResponseModel
> = audioNativeEditContentResponseModelResponse;

export declare namespace AudioNativeEditContentResponseModel {
  export interface Raw {
    project_id: string;
    converting: boolean;
    publishing: boolean;
    html_snippet: string;
  }
}
