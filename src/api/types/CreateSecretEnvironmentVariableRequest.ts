import * as core from '../../core';
import {
  CreateSecretEnvironmentVariableRequestType,
  createSecretEnvironmentVariableRequestType,
} from './CreateSecretEnvironmentVariableRequestType';
import {
  EnvironmentVariableSecretValueRequest,
  environmentVariableSecretValueRequest_3,
} from './EnvironmentVariableSecretValueRequest';

export interface CreateSecretEnvironmentVariableRequest {
  type: 'secret';
  /** Unique label for the environment variable. */
  label: string;
  /** Environment-specific secret references. Must include 'production' key. */
  values: Record<string, EnvironmentVariableSecretValueRequest>;
}
/**
 * zurg schema for the CreateSecretEnvironmentVariableRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createSecretEnvironmentVariableRequest: core.serialization.Schema<
  any,
  CreateSecretEnvironmentVariableRequest
> = core.serialization.object({
  label: core.serialization.string(),
  values: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => environmentVariableSecretValueRequest_3),
  ),
}) as unknown as core.serialization.Schema<any, CreateSecretEnvironmentVariableRequest>;
export const createSecretEnvironmentVariableRequestResponse =
  createSecretEnvironmentVariableRequest;
export const createSecretEnvironmentVariableRequestRequest = createSecretEnvironmentVariableRequest;
