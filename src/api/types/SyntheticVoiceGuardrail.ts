import * as core from '../../core';

/**
 * Flags caller audio as synthetic. There is no configurable trigger action.
 */
export interface SyntheticVoiceGuardrail {
  isEnabled?: boolean;
}
/**
 * zurg schema for the SyntheticVoiceGuardrail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const syntheticVoiceGuardrail: core.serialization.Schema<any, SyntheticVoiceGuardrail> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
  });
export const syntheticVoiceGuardrailResponse = syntheticVoiceGuardrail;
export const syntheticVoiceGuardrailRequest = syntheticVoiceGuardrail;
