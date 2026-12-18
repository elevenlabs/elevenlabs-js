import * as core from '../../core';

/**
 * Overrides for the voice's saved settings, applied to one generation.
 */
export interface ElevenV3VoiceSettings {
  /** How consistent the voice stays across generations. Lower values give more expressive, varied speech. */
  stability?: number;
}
/**
 * zurg schema for the ElevenV3VoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const elevenV3VoiceSettings: core.serialization.Schema<any, ElevenV3VoiceSettings> =
  core.serialization.object({
    stability: core.serialization.number().optional(),
  });
export const elevenV3VoiceSettingsResponse = elevenV3VoiceSettings;
export const elevenV3VoiceSettingsRequest = elevenV3VoiceSettings;
