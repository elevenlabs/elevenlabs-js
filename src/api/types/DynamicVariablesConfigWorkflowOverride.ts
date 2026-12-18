import * as core from '../../core';

export interface DynamicVariablesConfigWorkflowOverride {
  /** A dictionary of dynamic variable placeholders and their values */
  dynamicVariablePlaceholders?: Record<string, unknown>;
}
/**
 * zurg schema for the DynamicVariablesConfigWorkflowOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dynamicVariablesConfigWorkflowOverride: core.serialization.Schema<
  any,
  DynamicVariablesConfigWorkflowOverride
> = core.serialization.object({
  dynamicVariablePlaceholders: core.serialization.property(
    'dynamic_variable_placeholders',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
});
export const dynamicVariablesConfigWorkflowOverrideResponse =
  dynamicVariablesConfigWorkflowOverride;
export const dynamicVariablesConfigWorkflowOverrideRequest = dynamicVariablesConfigWorkflowOverride;
