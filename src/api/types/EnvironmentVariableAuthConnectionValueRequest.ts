import * as core from '../../core';

export interface EnvironmentVariableAuthConnectionValueRequest {
  authConnectionId: string;
}
/**
 * zurg schema for the EnvironmentVariableAuthConnectionValueRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentVariableAuthConnectionValueRequest_3: core.serialization.Schema<
  any,
  EnvironmentVariableAuthConnectionValueRequest
> = core.serialization.object({
  authConnectionId: core.serialization.property('auth_connection_id', core.serialization.string()),
});
export const environmentVariableAuthConnectionValueRequestResponse =
  environmentVariableAuthConnectionValueRequest_3;
export const environmentVariableAuthConnectionValueRequestRequest =
  environmentVariableAuthConnectionValueRequest_3;
