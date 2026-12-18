import * as core from '../../core';

export interface EnvironmentVariableAuthConnectionValue {
  authConnectionId: string;
}
/**
 * zurg schema for the EnvironmentVariableAuthConnectionValue model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentVariableAuthConnectionValue: core.serialization.Schema<
  any,
  EnvironmentVariableAuthConnectionValue
> = core.serialization.object({
  authConnectionId: core.serialization.property('auth_connection_id', core.serialization.string()),
});
export const environmentVariableAuthConnectionValueResponse =
  environmentVariableAuthConnectionValue;
export const environmentVariableAuthConnectionValueRequest = environmentVariableAuthConnectionValue;
