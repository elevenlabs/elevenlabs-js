import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listEnvironmentVariablesRequestType } from '../../../../api/resources/environmentVariables/types/ListEnvironmentVariablesRequestType';

export const ListEnvironmentVariablesRequestType: core.serialization.Schema<
  ListEnvironmentVariablesRequestType.Raw,
  ElevenLabs.environmentVariables.ListEnvironmentVariablesRequestType
> = listEnvironmentVariablesRequestType;

export declare namespace ListEnvironmentVariablesRequestType {
  export type Raw = 'string' | 'secret' | 'auth_connection';
}
