import * as core from '../../core';

export interface VoiceSettings {
  /** Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion. */
  stability?: number;
  /** This setting boosts the similarity to the original speaker. Using this setting requires a slightly higher computational load, which in turn increases latency. */
  useSpeakerBoost?: boolean;
  /** Determines how closely the AI should adhere to the original voice when attempting to replicate it. */
  similarityBoost?: number;
  /** Determines the style exaggeration of the voice. This setting attempts to amplify the style of the original speaker. It does consume additional computational resources and might increase latency if set to anything other than 0. */
  style?: number;
  /** Adjusts the speed of the voice. A value of 1.0 is the default speed, while values less than 1.0 slow down the speech, and values greater than 1.0 speed it up. */
  speed?: number;
  /** Controls how closely the output matches your professional voice clone samples (0–1). Lower values sound more versatile, while higher values preserve more of the original voice characteristics. We recommend 0 for most use cases, but if you do run into issues 0.5 could be a good fallback. Applies only to professional voice clones fine-tuned for the selected v4 model. */
  cloneStrength?: number;
}
/**
 * zurg schema for the VoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSettings: core.serialization.Schema<any, VoiceSettings> =
  core.serialization.object({
    stability: core.serialization.number().optional(),
    useSpeakerBoost: core.serialization.property(
      'use_speaker_boost',
      core.serialization.boolean().optional(),
    ),
    similarityBoost: core.serialization.property(
      'similarity_boost',
      core.serialization.number().optional(),
    ),
    style: core.serialization.number().optional(),
    speed: core.serialization.number().optional(),
    cloneStrength: core.serialization.property(
      'clone_strength',
      core.serialization.number().optional(),
    ),
  });
export const voiceSettingsResponse = voiceSettings;
export const voiceSettingsRequest = voiceSettings;
