import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  elevenV3VoiceSettingsRequest,
  elevenV3VoiceSettingsResponse,
} from '../../api/types/ElevenV3VoiceSettings';

export const ElevenV3VoiceSettings: core.serialization.Schema<
  ElevenV3VoiceSettings.Raw,
  ElevenLabs.ElevenV3VoiceSettings
> = elevenV3VoiceSettingsResponse;

export declare namespace ElevenV3VoiceSettings {
  export interface Raw {
    stability?: number | null;
  }
}
