import * as core from '../../core';

export interface EnvironmentVariableSecretValueRequest {
  secretId: string;
}
/**
 * zurg schema for the EnvironmentVariableSecretValueRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentVariableSecretValueRequest_3: core.serialization.Schema<
  any,
  EnvironmentVariableSecretValueRequest
> = core.serialization.object({
  secretId: core.serialization.property('secret_id', core.serialization.string()),
});
export const environmentVariableSecretValueRequestResponse =
  environmentVariableSecretValueRequest_3;
export const environmentVariableSecretValueRequestRequest = environmentVariableSecretValueRequest_3;
