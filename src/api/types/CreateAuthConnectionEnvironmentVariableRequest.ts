import * as core from '../../core';
import {
  CreateAuthConnectionEnvironmentVariableRequestType,
  createAuthConnectionEnvironmentVariableRequestType,
} from './CreateAuthConnectionEnvironmentVariableRequestType';
import {
  EnvironmentVariableAuthConnectionValueRequest,
  environmentVariableAuthConnectionValueRequest_3,
} from './EnvironmentVariableAuthConnectionValueRequest';

export interface CreateAuthConnectionEnvironmentVariableRequest {
  type: 'auth_connection';
  /** Unique label for the environment variable. */
  label: string;
  /** Environment-specific auth connection references. Must include 'production' key. */
  values: Record<string, EnvironmentVariableAuthConnectionValueRequest>;
}
/**
 * zurg schema for the CreateAuthConnectionEnvironmentVariableRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAuthConnectionEnvironmentVariableRequest: core.serialization.Schema<
  any,
  CreateAuthConnectionEnvironmentVariableRequest
> = core.serialization.object({
  label: core.serialization.string(),
  values: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => environmentVariableAuthConnectionValueRequest_3),
  ),
}) as unknown as core.serialization.Schema<any, CreateAuthConnectionEnvironmentVariableRequest>;
export const createAuthConnectionEnvironmentVariableRequestResponse =
  createAuthConnectionEnvironmentVariableRequest;
export const createAuthConnectionEnvironmentVariableRequestRequest =
  createAuthConnectionEnvironmentVariableRequest;
