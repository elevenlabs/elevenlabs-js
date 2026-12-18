import * as core from '../../core';

export interface DynamicVariableSchemaOverride {
  /** The name of the dynamic variable to use */
  dynamicVariable: string;
}
/**
 * zurg schema for the DynamicVariableSchemaOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dynamicVariableSchemaOverride: core.serialization.Schema<
  any,
  DynamicVariableSchemaOverride
> = core.serialization.object({
  dynamicVariable: core.serialization.property('dynamic_variable', core.serialization.string()),
});
export const dynamicVariableSchemaOverrideResponse = dynamicVariableSchemaOverride;
export const dynamicVariableSchemaOverrideRequest = dynamicVariableSchemaOverride;
