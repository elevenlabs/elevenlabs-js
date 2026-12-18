import * as core from '../../core';

/**
 * Used to reference a dynamic variable.
 */
export interface ConvAiDynamicVariable {
  variableName: string;
}
/**
 * zurg schema for the ConvAiDynamicVariable model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiDynamicVariable: core.serialization.Schema<any, ConvAiDynamicVariable> =
  core.serialization.object({
    variableName: core.serialization.property('variable_name', core.serialization.string()),
  });
export const convAiDynamicVariableResponse = convAiDynamicVariable;
export const convAiDynamicVariableRequest = convAiDynamicVariable;
