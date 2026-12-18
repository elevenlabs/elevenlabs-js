import * as core from '../../core';
import {
  CustomGuardrailsConfigInput,
  customGuardrailsConfigInput,
} from './CustomGuardrailsConfigInput';

/**
 * Container for custom guardrails, matching ModerationGuardrail pattern
 */
export interface CustomGuardrailInput {
  /** Config container for custom guardrails list */
  config?: CustomGuardrailsConfigInput;
}
/**
 * zurg schema for the CustomGuardrailInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customGuardrailInput: core.serialization.Schema<any, CustomGuardrailInput> =
  core.serialization.object({
    config: core.serialization.lazy(() => customGuardrailsConfigInput).optional(),
  });
export const customGuardrailInputResponse = customGuardrailInput;
export const customGuardrailInputRequest = customGuardrailInput;
