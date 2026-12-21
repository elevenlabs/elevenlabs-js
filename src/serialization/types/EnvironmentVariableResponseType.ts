import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { environmentVariableResponseType } from '../../api/types/EnvironmentVariableResponseType';

export const EnvironmentVariableResponseType: core.serialization.Schema<
  EnvironmentVariableResponseType.Raw,
  ElevenLabs.EnvironmentVariableResponseType
> = environmentVariableResponseType;

export declare namespace EnvironmentVariableResponseType {
  export type Raw = 'string' | 'secret' | 'auth_connection';
}
