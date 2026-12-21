import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariableSecretValueRequestRequest,
  environmentVariableSecretValueRequestResponse,
} from '../../api/types/EnvironmentVariableSecretValueRequest';

export const EnvironmentVariableSecretValueRequest: core.serialization.Schema<
  EnvironmentVariableSecretValueRequest.Raw,
  ElevenLabs.EnvironmentVariableSecretValueRequest
> = environmentVariableSecretValueRequestResponse;

export declare namespace EnvironmentVariableSecretValueRequest {
  export interface Raw {
    secret_id: string;
  }
}
