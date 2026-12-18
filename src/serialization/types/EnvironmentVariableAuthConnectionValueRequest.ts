import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariableAuthConnectionValueRequestRequest,
  environmentVariableAuthConnectionValueRequestResponse,
} from '../../api/types/EnvironmentVariableAuthConnectionValueRequest';

export const EnvironmentVariableAuthConnectionValueRequest: core.serialization.Schema<
  EnvironmentVariableAuthConnectionValueRequest.Raw,
  ElevenLabs.EnvironmentVariableAuthConnectionValueRequest
> = environmentVariableAuthConnectionValueRequestResponse;

export declare namespace EnvironmentVariableAuthConnectionValueRequest {
  export interface Raw {
    auth_connection_id: string;
  }
}
