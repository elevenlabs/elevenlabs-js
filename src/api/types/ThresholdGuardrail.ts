import * as core from '../../core';

export interface ThresholdGuardrail {
  isEnabled?: boolean;
  threshold?: number;
}
/**
 * zurg schema for the ThresholdGuardrail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const thresholdGuardrail: core.serialization.Schema<any, ThresholdGuardrail> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
    threshold: core.serialization.number().optional(),
  });
export const thresholdGuardrailResponse = thresholdGuardrail;
export const thresholdGuardrailRequest = thresholdGuardrail;
