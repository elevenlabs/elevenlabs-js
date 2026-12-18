import * as core from '../../core';

/**
 * References an environment variable of type 'auth_connection' by label.
At runtime, resolves to the auth connection for the current environment,
falling back to the default environment.
 */
export interface EnvironmentAuthConnectionLocator {
  envVarLabel: string;
}
/**
 * zurg schema for the EnvironmentAuthConnectionLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentAuthConnectionLocator: core.serialization.Schema<
  any,
  EnvironmentAuthConnectionLocator
> = core.serialization.object({
  envVarLabel: core.serialization.property('env_var_label', core.serialization.string()),
});
export const environmentAuthConnectionLocatorResponse = environmentAuthConnectionLocator;
export const environmentAuthConnectionLocatorRequest = environmentAuthConnectionLocator;
