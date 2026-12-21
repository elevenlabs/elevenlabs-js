import * as core from '../../core';
import {
  CustomGuardrailsConfigOutput,
  customGuardrailsConfigOutput,
} from './CustomGuardrailsConfigOutput';

/**
 * Container for custom guardrails, matching ModerationGuardrail pattern
 */
export interface CustomGuardrailOutput {
  /** Config container for custom guardrails list */
  config?: CustomGuardrailsConfigOutput;
}
/**
 * zurg schema for the CustomGuardrailOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customGuardrailOutput: core.serialization.Schema<any, CustomGuardrailOutput> =
  core.serialization.object({
    config: core.serialization.lazy(() => customGuardrailsConfigOutput).optional(),
  });
export const customGuardrailOutputResponse = customGuardrailOutput;
export const customGuardrailOutputRequest = customGuardrailOutput;
