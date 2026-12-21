import * as core from '../../core';

/**
 * Overrides for the voice's saved settings, applied to one generation.
 */
export interface TtsVoiceSettings {
  /** How consistent the voice stays across generations. Lower values give more expressive, varied speech. */
  stability?: number;
  /** How closely the output adheres to the original voice. */
  similarityBoost?: number;
  /** How strongly the speaking style is exaggerated. */
  style?: number;
  /** Whether to boost similarity to the original speaker, at some latency cost. */
  useSpeakerBoost?: boolean;
  /** The speed of the generated speech, where 1.0 is the voice's natural pace. */
  speed?: number;
}
/**
 * zurg schema for the TtsVoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ttsVoiceSettings: core.serialization.Schema<any, TtsVoiceSettings> =
  core.serialization.object({
    stability: core.serialization.number().optional(),
    similarityBoost: core.serialization.property(
      'similarity_boost',
      core.serialization.number().optional(),
    ),
    style: core.serialization.number().optional(),
    useSpeakerBoost: core.serialization.property(
      'use_speaker_boost',
      core.serialization.boolean().optional(),
    ),
    speed: core.serialization.number().optional(),
  });
export const ttsVoiceSettingsResponse = ttsVoiceSettings;
export const ttsVoiceSettingsRequest = ttsVoiceSettings;
