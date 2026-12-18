import * as core from '../../../../../../core';
import {
  CreateOAuth2ClientCredsRequest as _CreateOAuth2ClientCredsRequest,
  createOAuth2ClientCredsRequest,
} from '../../../../../types/CreateOAuth2ClientCredsRequest';
import {
  CreateCustomHeaderAuthRequest as _CreateCustomHeaderAuthRequest,
  createCustomHeaderAuthRequest,
} from '../../../../../types/CreateCustomHeaderAuthRequest';
import {
  CreateBasicAuthRequest as _CreateBasicAuthRequest,
  createBasicAuthRequest,
} from '../../../../../types/CreateBasicAuthRequest';
import {
  CreateBearerAuthRequest as _CreateBearerAuthRequest,
  createBearerAuthRequest,
} from '../../../../../types/CreateBearerAuthRequest';
import {
  CreateOAuth2JwtRequest as _CreateOAuth2JwtRequest,
  createOAuth2JwtRequest,
} from '../../../../../types/CreateOAuth2JwtRequest';
import {
  CreatePrivateKeyJwtRequest as _CreatePrivateKeyJwtRequest,
  createPrivateKeyJwtRequest,
} from '../../../../../types/CreatePrivateKeyJwtRequest';
import {
  CreateMtlsAuthRequest as _CreateMtlsAuthRequest,
  createMtlsAuthRequest,
} from '../../../../../types/CreateMtlsAuthRequest';

/**
 * Auth connection to create
 */
export type CreateAuthConnectionsRequestBody =
  | CreateAuthConnectionsRequestBody.Oauth2ClientCredentials
  | CreateAuthConnectionsRequestBody.CustomHeaderAuth
  | CreateAuthConnectionsRequestBody.BasicAuth
  | CreateAuthConnectionsRequestBody.BearerAuth
  | CreateAuthConnectionsRequestBody.Oauth2Jwt
  | CreateAuthConnectionsRequestBody.PrivateKeyJwt
  | CreateAuthConnectionsRequestBody.Mtls;

export namespace CreateAuthConnectionsRequestBody {
  export interface Oauth2ClientCredentials extends _CreateOAuth2ClientCredsRequest {
    authType: 'oauth2_client_credentials';
  }
  export interface CustomHeaderAuth extends _CreateCustomHeaderAuthRequest {
    authType: 'custom_header_auth';
  }
  export interface BasicAuth extends _CreateBasicAuthRequest {
    authType: 'basic_auth';
  }
  export interface BearerAuth extends _CreateBearerAuthRequest {
    authType: 'bearer_auth';
  }
  export interface Oauth2Jwt extends _CreateOAuth2JwtRequest {
    authType: 'oauth2_jwt';
  }
  export interface PrivateKeyJwt extends _CreatePrivateKeyJwtRequest {
    authType: 'private_key_jwt';
  }
  export interface Mtls extends _CreateMtlsAuthRequest {
    authType: 'mtls';
  }
}

export const createAuthConnectionsRequestBody: core.serialization.Schema<
  any,
  CreateAuthConnectionsRequestBody
> = core.serialization.union(core.serialization.discriminant('authType', 'auth_type'), {
  oauth2_client_credentials: core.serialization.lazyObject(
    () => createOAuth2ClientCredsRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  custom_header_auth: core.serialization.lazyObject(
    () => createCustomHeaderAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  basic_auth: core.serialization.lazyObject(
    () => createBasicAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  bearer_auth: core.serialization.lazyObject(
    () => createBearerAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  oauth2_jwt: core.serialization.lazyObject(
    () => createOAuth2JwtRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  private_key_jwt: core.serialization.lazyObject(
    () => createPrivateKeyJwtRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mtls: core.serialization.lazyObject(
    () => createMtlsAuthRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const createAuthConnectionsRequestBodyResponse = createAuthConnectionsRequestBody;
export const createAuthConnectionsRequestBodyRequest = createAuthConnectionsRequestBody;
