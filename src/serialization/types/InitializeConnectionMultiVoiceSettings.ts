import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionMultiVoiceSettingsRequest,
  initializeConnectionMultiVoiceSettingsResponse,
} from '../../api/types/InitializeConnectionMultiVoiceSettings';

export const InitializeConnectionMultiVoiceSettings: core.serialization.Schema<
  InitializeConnectionMultiVoiceSettings.Raw,
  ElevenLabs.InitializeConnectionMultiVoiceSettings
> = initializeConnectionMultiVoiceSettingsResponse;

export declare namespace InitializeConnectionMultiVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity_boost?: number | null;
    style?: number | null;
    use_speaker_boost?: boolean | null;
    speed?: number | null;
  }
}
