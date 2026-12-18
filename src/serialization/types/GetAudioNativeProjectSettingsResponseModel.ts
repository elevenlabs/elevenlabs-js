import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAudioNativeProjectSettingsResponseModelRequest,
  getAudioNativeProjectSettingsResponseModelResponse,
} from '../../api/types/GetAudioNativeProjectSettingsResponseModel';
import type { AudioNativeProjectSettingsResponseModel } from './AudioNativeProjectSettingsResponseModel';

export const GetAudioNativeProjectSettingsResponseModel: core.serialization.Schema<
  GetAudioNativeProjectSettingsResponseModel.Raw,
  ElevenLabs.GetAudioNativeProjectSettingsResponseModel
> = getAudioNativeProjectSettingsResponseModelResponse;

export declare namespace GetAudioNativeProjectSettingsResponseModel {
  export interface Raw {
    enabled: boolean;
    snapshot_id?: string | null;
    settings?: AudioNativeProjectSettingsResponseModel.Raw | null;
  }
}
