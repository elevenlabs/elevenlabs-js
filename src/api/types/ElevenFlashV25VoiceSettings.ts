import * as core from '../../core';

/**
 * Overrides for the voice's saved settings, applied to one generation.
 */
export interface ElevenFlashV25VoiceSettings {
  /** How consistent the voice stays across generations. Lower values give more expressive, varied speech. */
  stability?: number;
  /** How closely the output adheres to the original voice. */
  similarityBoost?: number;
  /** The speed of the generated speech, where 1.0 is the voice's natural pace. */
  speed?: number;
}
/**
 * zurg schema for the ElevenFlashV25VoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const elevenFlashV25VoiceSettings: core.serialization.Schema<
  any,
  ElevenFlashV25VoiceSettings
> = core.serialization.object({
  stability: core.serialization.number().optional(),
  similarityBoost: core.serialization.property(
    'similarity_boost',
    core.serialization.number().optional(),
  ),
  speed: core.serialization.number().optional(),
});
export const elevenFlashV25VoiceSettingsResponse = elevenFlashV25VoiceSettings;
export const elevenFlashV25VoiceSettingsRequest = elevenFlashV25VoiceSettings;
