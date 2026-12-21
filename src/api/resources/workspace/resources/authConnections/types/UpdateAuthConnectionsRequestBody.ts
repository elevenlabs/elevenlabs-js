import * as core from '../../../../../../core';
import {
  UpdateOAuth2ClientCredsRequest as _UpdateOAuth2ClientCredsRequest,
  updateOAuth2ClientCredsRequest,
} from '../../../../../types/UpdateOAuth2ClientCredsRequest';
import {
  UpdateBasicAuthRequest as _UpdateBasicAuthRequest,
  updateBasicAuthRequest,
} from '../../../../../types/UpdateBasicAuthRequest';
import {
  UpdateBearerAuthRequest as _UpdateBearerAuthRequest,
  updateBearerAuthRequest,
} from '../../../../../types/UpdateBearerAuthRequest';
import {
  UpdateOAuth2JwtRequest as _UpdateOAuth2JwtRequest,
  updateOAuth2JwtRequest,
} from '../../../../../types/UpdateOAuth2JwtRequest';
import {
  UpdateMtlsAuthRequest as _UpdateMtlsAuthRequest,
  updateMtlsAuthRequest,
} from '../../../../../types/UpdateMtlsAuthRequest';

/**
 * Updated auth connection fields
 */
export type UpdateAuthConnectionsRequestBody =
  | UpdateAuthConnectionsRequestBody.Oauth2ClientCredentials
  | UpdateAuthConnectionsRequestBody.BasicAuth
  | UpdateAuthConnectionsRequestBody.BearerAuth
  | UpdateAuthConnectionsRequestBody.Oauth2Jwt
  | UpdateAuthConnectionsRequestBody.Mtls;

export namespace UpdateAuthConnectionsRequestBody {
  export interface Oauth2ClientCredentials extends _UpdateOAuth2ClientCredsRequest {
    authType: 'oauth2_client_credentials';
  }
  export interface BasicAuth extends _UpdateBasicAuthRequest {
    authType: 'basic_auth';
  }
  export interface BearerAuth extends _UpdateBearerAuthRequest {
    authType: 'bearer_auth';
  }
  export interface Oauth2Jwt extends _UpdateOAuth2JwtRequest {
    authType: 'oauth2_jwt';
  }
  export interface Mtls extends _UpdateMtlsAuthRequest {
    authType: 'mtls';
  }
}

export const updateAuthConnectionsRequestBody: core.serialization.Schema<
  any,
  UpdateAuthConnectionsRequestBody
> = core.serialization.union(core.serialization.discriminant('authType', 'auth_type'), {
  oauth2_client_credentials: core.serialization.lazyObject(
    () => updateOAuth2ClientCredsRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  basic_auth: core.serialization.lazyObject(
    () => updateBasicAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  bearer_auth: core.serialization.lazyObject(
    () => updateBearerAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  oauth2_jwt: core.serialization.lazyObject(
    () => updateOAuth2JwtRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mtls: core.serialization.lazyObject(
    () => updateMtlsAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const updateAuthConnectionsRequestBodyResponse = updateAuthConnectionsRequestBody;
export const updateAuthConnectionsRequestBodyRequest = updateAuthConnectionsRequestBody;
