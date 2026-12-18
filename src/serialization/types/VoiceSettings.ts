import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSettingsRequest, voiceSettingsResponse } from '../../api/types/VoiceSettings';

export const VoiceSettings: core.serialization.Schema<VoiceSettings.Raw, ElevenLabs.VoiceSettings> =
  voiceSettingsResponse;

export declare namespace VoiceSettings {
  export interface Raw {
    stability?: number | null;
    use_speaker_boost?: boolean | null;
    similarity_boost?: number | null;
    style?: number | null;
    speed?: number | null;
    clone_strength?: number | null;
  }
}
