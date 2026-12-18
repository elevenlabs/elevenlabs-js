import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariableAuthConnectionValueRequest,
  environmentVariableAuthConnectionValueResponse,
} from '../../api/types/EnvironmentVariableAuthConnectionValue';

export const EnvironmentVariableAuthConnectionValue: core.serialization.Schema<
  EnvironmentVariableAuthConnectionValue.Raw,
  ElevenLabs.EnvironmentVariableAuthConnectionValue
> = environmentVariableAuthConnectionValueResponse;

export declare namespace EnvironmentVariableAuthConnectionValue {
  export interface Raw {
    auth_connection_id: string;
  }
}
