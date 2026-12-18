import * as core from '../../core';

export interface DynamicVariablesConfig {
  /** A dictionary of dynamic variable placeholders and their values */
  dynamicVariablePlaceholders?: Record<string, unknown>;
}
/**
 * zurg schema for the DynamicVariablesConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dynamicVariablesConfig: core.serialization.Schema<any, DynamicVariablesConfig> =
  core.serialization.object({
    dynamicVariablePlaceholders: core.serialization.property(
      'dynamic_variable_placeholders',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
  });
export const dynamicVariablesConfigResponse = dynamicVariablesConfig;
export const dynamicVariablesConfigRequest = dynamicVariablesConfig;
