import * as core from '../../core';
import { CustomGuardrailConfig, customGuardrailConfig } from './CustomGuardrailConfig';

/**
 * Config container for custom guardrails list
 */
export interface CustomGuardrailsConfigInput {
  configs?: CustomGuardrailConfig[];
}
/**
 * zurg schema for the CustomGuardrailsConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customGuardrailsConfigInput: core.serialization.Schema<
  any,
  CustomGuardrailsConfigInput
> = core.serialization.object({
  configs: core.serialization.list(core.serialization.lazy(() => customGuardrailConfig)).optional(),
});
export const customGuardrailsConfigInputResponse = customGuardrailsConfigInput;
export const customGuardrailsConfigInputRequest = customGuardrailsConfigInput;
