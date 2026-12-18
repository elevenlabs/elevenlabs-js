import * as core from '../../../../core';
import {
  CreateStringEnvironmentVariableRequest as _CreateStringEnvironmentVariableRequest,
  createStringEnvironmentVariableRequest,
} from '../../../types/CreateStringEnvironmentVariableRequest';
import {
  CreateSecretEnvironmentVariableRequest as _CreateSecretEnvironmentVariableRequest,
  createSecretEnvironmentVariableRequest,
} from '../../../types/CreateSecretEnvironmentVariableRequest';
import {
  CreateAuthConnectionEnvironmentVariableRequest as _CreateAuthConnectionEnvironmentVariableRequest,
  createAuthConnectionEnvironmentVariableRequest,
} from '../../../types/CreateAuthConnectionEnvironmentVariableRequest';

export type CreateEnvironmentVariablesRequestBody =
  | CreateEnvironmentVariablesRequestBody.String
  | CreateEnvironmentVariablesRequestBody.Secret
  | CreateEnvironmentVariablesRequestBody.AuthConnection;

export namespace CreateEnvironmentVariablesRequestBody {
  export interface String extends _CreateStringEnvironmentVariableRequest {
    type: 'string';
  }
  export interface Secret extends _CreateSecretEnvironmentVariableRequest {
    type: 'secret';
  }
  export interface AuthConnection extends _CreateAuthConnectionEnvironmentVariableRequest {
    type: 'auth_connection';
  }
}

export const createEnvironmentVariablesRequestBody: core.serialization.Schema<
  any,
  CreateEnvironmentVariablesRequestBody
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  string: core.serialization.lazyObject(
    () =>
      createStringEnvironmentVariableRequest as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  secret: core.serialization.lazyObject(
    () =>
      createSecretEnvironmentVariableRequest as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  auth_connection: core.serialization.lazyObject(
    () =>
      createAuthConnectionEnvironmentVariableRequest as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const createEnvironmentVariablesRequestBodyResponse = createEnvironmentVariablesRequestBody;
export const createEnvironmentVariablesRequestBodyRequest = createEnvironmentVariablesRequestBody;
