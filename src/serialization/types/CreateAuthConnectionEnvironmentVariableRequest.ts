import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAuthConnectionEnvironmentVariableRequestRequest,
  createAuthConnectionEnvironmentVariableRequestResponse,
} from '../../api/types/CreateAuthConnectionEnvironmentVariableRequest';
import type { CreateAuthConnectionEnvironmentVariableRequestType } from './CreateAuthConnectionEnvironmentVariableRequestType';
import type { EnvironmentVariableAuthConnectionValueRequest } from './EnvironmentVariableAuthConnectionValueRequest';

export const CreateAuthConnectionEnvironmentVariableRequest: core.serialization.Schema<
  CreateAuthConnectionEnvironmentVariableRequest.Raw,
  ElevenLabs.CreateAuthConnectionEnvironmentVariableRequest
> = createAuthConnectionEnvironmentVariableRequestResponse as unknown as core.serialization.Schema<
  CreateAuthConnectionEnvironmentVariableRequest.Raw,
  ElevenLabs.CreateAuthConnectionEnvironmentVariableRequest
>;

export declare namespace CreateAuthConnectionEnvironmentVariableRequest {
  export interface Raw {
    type: CreateAuthConnectionEnvironmentVariableRequestType.Raw;
    label: string;
    values: Record<string, EnvironmentVariableAuthConnectionValueRequest.Raw>;
  }
}
