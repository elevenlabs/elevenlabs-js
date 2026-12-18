import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initialiseContextVoiceSettingsRequest,
  initialiseContextVoiceSettingsResponse,
} from '../../api/types/InitialiseContextVoiceSettings';

export const InitialiseContextVoiceSettings: core.serialization.Schema<
  InitialiseContextVoiceSettings.Raw,
  ElevenLabs.InitialiseContextVoiceSettings
> = initialiseContextVoiceSettingsResponse;

export declare namespace InitialiseContextVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity_boost?: number | null;
    style?: number | null;
    use_speaker_boost?: boolean | null;
    speed?: number | null;
  }
}
