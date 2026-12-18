import * as core from '../../core';

/**
 * Used to reference an environment variable by label.
 */
export interface ConvAiEnvVarLocator {
  envVarLabel: string;
}
/**
 * zurg schema for the ConvAiEnvVarLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiEnvVarLocator: core.serialization.Schema<any, ConvAiEnvVarLocator> =
  core.serialization.object({
    envVarLabel: core.serialization.property('env_var_label', core.serialization.string()),
  });
export const convAiEnvVarLocatorResponse = convAiEnvVarLocator;
export const convAiEnvVarLocatorRequest = convAiEnvVarLocator;
