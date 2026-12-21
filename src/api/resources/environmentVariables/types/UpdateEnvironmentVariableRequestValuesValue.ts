import * as core from '../../../../core';
import {
  EnvironmentVariableSecretValueRequest,
  environmentVariableSecretValueRequest_3,
} from '../../../types/EnvironmentVariableSecretValueRequest';
import {
  EnvironmentVariableAuthConnectionValueRequest,
  environmentVariableAuthConnectionValueRequest_3,
} from '../../../types/EnvironmentVariableAuthConnectionValueRequest';

export type UpdateEnvironmentVariableRequestValuesValue =
  | string
  | EnvironmentVariableSecretValueRequest
  | EnvironmentVariableAuthConnectionValueRequest;

export const updateEnvironmentVariableRequestValuesValue: core.serialization.Schema<
  any,
  UpdateEnvironmentVariableRequestValuesValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => environmentVariableSecretValueRequest_3),
  core.serialization.lazy(() => environmentVariableAuthConnectionValueRequest_3),
]);
export const updateEnvironmentVariableRequestValuesValueResponse =
  updateEnvironmentVariableRequestValuesValue;
export const updateEnvironmentVariableRequestValuesValueRequest =
  updateEnvironmentVariableRequestValuesValue;
