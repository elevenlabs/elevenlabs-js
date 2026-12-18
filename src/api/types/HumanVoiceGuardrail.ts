import * as core from '../../core';

/**
 * Flags caller audio as human. There is no configurable trigger action.
 */
export interface HumanVoiceGuardrail {
  isEnabled?: boolean;
}
/**
 * zurg schema for the HumanVoiceGuardrail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const humanVoiceGuardrail: core.serialization.Schema<any, HumanVoiceGuardrail> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
  });
export const humanVoiceGuardrailResponse = humanVoiceGuardrail;
export const humanVoiceGuardrailRequest = humanVoiceGuardrail;
