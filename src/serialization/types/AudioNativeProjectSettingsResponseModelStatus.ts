import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioNativeProjectSettingsResponseModelStatus } from '../../api/types/AudioNativeProjectSettingsResponseModelStatus';

export const AudioNativeProjectSettingsResponseModelStatus: core.serialization.Schema<
  AudioNativeProjectSettingsResponseModelStatus.Raw,
  ElevenLabs.AudioNativeProjectSettingsResponseModelStatus
> = audioNativeProjectSettingsResponseModelStatus;

export declare namespace AudioNativeProjectSettingsResponseModelStatus {
  export type Raw = 'processing' | 'ready';
}
