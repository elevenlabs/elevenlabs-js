import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariableSecretValueRequest,
  environmentVariableSecretValueResponse,
} from '../../api/types/EnvironmentVariableSecretValue';

export const EnvironmentVariableSecretValue: core.serialization.Schema<
  EnvironmentVariableSecretValue.Raw,
  ElevenLabs.EnvironmentVariableSecretValue
> = environmentVariableSecretValueResponse;

export declare namespace EnvironmentVariableSecretValue {
  export interface Raw {
    secret_id: string;
  }
}
