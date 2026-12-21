import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ttsVoiceSettingsRequest,
  ttsVoiceSettingsResponse,
} from '../../api/types/TtsVoiceSettings';

export const TtsVoiceSettings: core.serialization.Schema<
  TtsVoiceSettings.Raw,
  ElevenLabs.TtsVoiceSettings
> = ttsVoiceSettingsResponse;

export declare namespace TtsVoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity_boost?: number | null;
    style?: number | null;
    use_speaker_boost?: boolean | null;
    speed?: number | null;
  }
}
