import * as core from '../../core';

export interface DubbingVoiceSettings {
  /** How strongly the dubbed speakers clone the source voices, 0 to 10. */
  cloningStrength?: number;
}
/**
 * zurg schema for the DubbingVoiceSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingVoiceSettings: core.serialization.Schema<any, DubbingVoiceSettings> =
  core.serialization.object({
    cloningStrength: core.serialization.property(
      'cloning_strength',
      core.serialization.number().optional(),
    ),
  });
export const dubbingVoiceSettingsResponse = dubbingVoiceSettings;
export const dubbingVoiceSettingsRequest = dubbingVoiceSettings;
