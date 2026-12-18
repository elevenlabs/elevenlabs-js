import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createSecretEnvironmentVariableRequestRequest,
  createSecretEnvironmentVariableRequestResponse,
} from '../../api/types/CreateSecretEnvironmentVariableRequest';
import type { CreateSecretEnvironmentVariableRequestType } from './CreateSecretEnvironmentVariableRequestType';
import type { EnvironmentVariableSecretValueRequest } from './EnvironmentVariableSecretValueRequest';

export const CreateSecretEnvironmentVariableRequest: core.serialization.Schema<
  CreateSecretEnvironmentVariableRequest.Raw,
  ElevenLabs.CreateSecretEnvironmentVariableRequest
> = createSecretEnvironmentVariableRequestResponse as unknown as core.serialization.Schema<
  CreateSecretEnvironmentVariableRequest.Raw,
  ElevenLabs.CreateSecretEnvironmentVariableRequest
>;

export declare namespace CreateSecretEnvironmentVariableRequest {
  export interface Raw {
    type: CreateSecretEnvironmentVariableRequestType.Raw;
    label: string;
    values: Record<string, EnvironmentVariableSecretValueRequest.Raw>;
  }
}
