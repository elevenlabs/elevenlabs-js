import * as core from '../../core';
import {
  EnvironmentVariableSecretValue,
  environmentVariableSecretValue,
} from './EnvironmentVariableSecretValue';
import {
  EnvironmentVariableAuthConnectionValue,
  environmentVariableAuthConnectionValue,
} from './EnvironmentVariableAuthConnectionValue';

export type EnvironmentVariableResponseValues =
  | Record<string, string>
  | Record<string, EnvironmentVariableSecretValue>
  | Record<string, EnvironmentVariableAuthConnectionValue>;

export const environmentVariableResponseValues: core.serialization.Schema<
  any,
  EnvironmentVariableResponseValues
> = core.serialization.undiscriminatedUnion([
  core.serialization.record(core.serialization.string(), core.serialization.string()),
  core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => environmentVariableSecretValue),
  ),
  core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => environmentVariableAuthConnectionValue),
  ),
]);
export const environmentVariableResponseValuesResponse = environmentVariableResponseValues;
export const environmentVariableResponseValuesRequest = environmentVariableResponseValues;
