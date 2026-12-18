import * as core from '../../core';

export interface SendTextVoiceSettings {
  stability?: number;
  similarityBoost?: number;
  style?: number;
  useSpeakerBoost?: boolean;
  speed?: number;
}
/**
 * zurg schema for the SendTextVoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sendTextVoiceSettings: core.serialization.Schema<any, SendTextVoiceSettings> =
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
export const sendTextVoiceSettingsResponse = sendTextVoiceSettings;
export const sendTextVoiceSettingsRequest = sendTextVoiceSettings;
