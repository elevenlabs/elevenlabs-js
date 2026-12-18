import * as core from '../../core';

export interface FocusGuardrail {
  isEnabled?: boolean;
}
/**
 * zurg schema for the FocusGuardrail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const focusGuardrail: core.serialization.Schema<any, FocusGuardrail> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
  });
export const focusGuardrailResponse = focusGuardrail;
export const focusGuardrailRequest = focusGuardrail;
