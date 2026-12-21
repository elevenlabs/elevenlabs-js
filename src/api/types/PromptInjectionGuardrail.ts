import * as core from '../../core';

export interface PromptInjectionGuardrail {
  isEnabled?: boolean;
}
/**
 * zurg schema for the PromptInjectionGuardrail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const promptInjectionGuardrail: core.serialization.Schema<any, PromptInjectionGuardrail> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
  });
export const promptInjectionGuardrailResponse = promptInjectionGuardrail;
export const promptInjectionGuardrailRequest = promptInjectionGuardrail;
