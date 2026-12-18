import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  createEnvironmentVariablesRequestBodyRequest,
  createEnvironmentVariablesRequestBodyResponse,
} from '../../../../api/resources/environmentVariables/types/CreateEnvironmentVariablesRequestBody';
import type { CreateAuthConnectionEnvironmentVariableRequest as _CreateAuthConnectionEnvironmentVariableRequest } from '../../../types/CreateAuthConnectionEnvironmentVariableRequest';
import type { CreateSecretEnvironmentVariableRequest as _CreateSecretEnvironmentVariableRequest } from '../../../types/CreateSecretEnvironmentVariableRequest';
import type { CreateStringEnvironmentVariableRequest as _CreateStringEnvironmentVariableRequest } from '../../../types/CreateStringEnvironmentVariableRequest';

export const CreateEnvironmentVariablesRequestBody: core.serialization.Schema<
  CreateEnvironmentVariablesRequestBody.Raw,
  ElevenLabs.environmentVariables.CreateEnvironmentVariablesRequestBody
> = createEnvironmentVariablesRequestBodyResponse;

export declare namespace CreateEnvironmentVariablesRequestBody {
  export type Raw =
    | CreateEnvironmentVariablesRequestBody.String
    | CreateEnvironmentVariablesRequestBody.Secret
    | CreateEnvironmentVariablesRequestBody.AuthConnection;

  export interface String extends _CreateStringEnvironmentVariableRequest.Raw {
    type: 'string';
  }
  export interface Secret extends _CreateSecretEnvironmentVariableRequest.Raw {
    type: 'secret';
  }
  export interface AuthConnection extends _CreateAuthConnectionEnvironmentVariableRequest.Raw {
    type: 'auth_connection';
  }
}
