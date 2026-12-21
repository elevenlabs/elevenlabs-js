import * as core from '../../core';
import { CustomGuardrailConfig, customGuardrailConfig } from './CustomGuardrailConfig';

/**
 * Config container for custom guardrails list
 */
export interface CustomGuardrailsConfigOutput {
  configs?: CustomGuardrailConfig[];
}
/**
 * zurg schema for the CustomGuardrailsConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customGuardrailsConfigOutput: core.serialization.Schema<
  any,
  CustomGuardrailsConfigOutput
> = core.serialization.object({
  configs: core.serialization.list(core.serialization.lazy(() => customGuardrailConfig)).optional(),
});
export const customGuardrailsConfigOutputResponse = customGuardrailsConfigOutput;
export const customGuardrailsConfigOutputRequest = customGuardrailsConfigOutput;
