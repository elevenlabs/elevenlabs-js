import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createAuthConnectionEnvironmentVariableRequestType } from '../../api/types/CreateAuthConnectionEnvironmentVariableRequestType';

export const CreateAuthConnectionEnvironmentVariableRequestType: core.serialization.Schema<
  CreateAuthConnectionEnvironmentVariableRequestType.Raw,
  ElevenLabs.CreateAuthConnectionEnvironmentVariableRequestType
> = createAuthConnectionEnvironmentVariableRequestType;

export declare namespace CreateAuthConnectionEnvironmentVariableRequestType {
  export type Raw = 'auth_connection';
}
