import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  elevenFlashV25VoiceSettingsRequest,
  elevenFlashV25VoiceSettingsResponse,
} from '../../api/types/ElevenFlashV25VoiceSettings';

export const ElevenFlashV25VoiceSettings: core.serialization.Schema<
  ElevenFlashV25VoiceSettings.Raw,
  ElevenLabs.ElevenFlashV25VoiceSettings
> = elevenFlashV25VoiceSettingsResponse;

export declare namespace ElevenFlashV25VoiceSettings {
  export interface Raw {
    stability?: number | null;
    similarity_boost?: number | null;
    speed?: number | null;
  }
}
