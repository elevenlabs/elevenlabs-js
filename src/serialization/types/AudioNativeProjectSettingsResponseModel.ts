import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioNativeProjectSettingsResponseModelRequest,
  audioNativeProjectSettingsResponseModelResponse,
} from '../../api/types/AudioNativeProjectSettingsResponseModel';
import type { AudioNativeProjectSettingsResponseModelStatus } from './AudioNativeProjectSettingsResponseModelStatus';

export const AudioNativeProjectSettingsResponseModel: core.serialization.Schema<
  AudioNativeProjectSettingsResponseModel.Raw,
  ElevenLabs.AudioNativeProjectSettingsResponseModel
> = audioNativeProjectSettingsResponseModelResponse;

export declare namespace AudioNativeProjectSettingsResponseModel {
  export interface Raw {
    title: string;
    image: string;
    author: string;
    small: boolean;
    text_color: string;
    background_color: string;
    sessionization: number;
    audio_path?: string | null;
    audio_url?: string | null;
    status?: AudioNativeProjectSettingsResponseModelStatus.Raw | null;
  }
}
