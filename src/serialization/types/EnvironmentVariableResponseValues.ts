import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariableResponseValuesRequest,
  environmentVariableResponseValuesResponse,
} from '../../api/types/EnvironmentVariableResponseValues';
import type { EnvironmentVariableAuthConnectionValue } from './EnvironmentVariableAuthConnectionValue';
import type { EnvironmentVariableSecretValue } from './EnvironmentVariableSecretValue';

export const EnvironmentVariableResponseValues: core.serialization.Schema<
  EnvironmentVariableResponseValues.Raw,
  ElevenLabs.EnvironmentVariableResponseValues
> = environmentVariableResponseValuesResponse;

export declare namespace EnvironmentVariableResponseValues {
  export type Raw =
    | Record<string, string>
    | Record<string, EnvironmentVariableSecretValue.Raw>
    | Record<string, EnvironmentVariableAuthConnectionValue.Raw>;
}
