import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionVoiceSettingsRequest,
  initializeConnectionVoiceSettingsResponse,
} from '../../api/types/InitializeConnectionVoiceSettings';

export const InitializeConnectionVoiceSettings: core.serialization.Schema<
  InitializeConnectionVoiceSettings.Raw,
  ElevenLabs.InitializeConnectionVoiceSettings
> = initializeConnectionVoiceSettingsResponse;

export declare namespace InitializeConnectionVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity_boost?: number | null;
    style?: number | null;
    use_speaker_boost?: boolean | null;
    speed?: number | null;
  }
}
