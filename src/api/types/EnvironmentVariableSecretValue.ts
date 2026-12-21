import * as core from '../../core';

export interface EnvironmentVariableSecretValue {
  secretId: string;
}
/**
 * zurg schema for the EnvironmentVariableSecretValue model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentVariableSecretValue: core.serialization.Schema<
  any,
  EnvironmentVariableSecretValue
> = core.serialization.object({
  secretId: core.serialization.property('secret_id', core.serialization.string()),
});
export const environmentVariableSecretValueResponse = environmentVariableSecretValue;
export const environmentVariableSecretValueRequest = environmentVariableSecretValue;
