import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createAuthConnectionsRequestBodyRequest,
  createAuthConnectionsRequestBodyResponse,
} from '../../../../../../api/resources/workspace/resources/authConnections/types/CreateAuthConnectionsRequestBody';
import type { CreateBasicAuthRequest as _CreateBasicAuthRequest } from '../../../../../types/CreateBasicAuthRequest';
import type { CreateBearerAuthRequest as _CreateBearerAuthRequest } from '../../../../../types/CreateBearerAuthRequest';
import type { CreateCustomHeaderAuthRequest as _CreateCustomHeaderAuthRequest } from '../../../../../types/CreateCustomHeaderAuthRequest';
import type { CreateMtlsAuthRequest as _CreateMtlsAuthRequest } from '../../../../../types/CreateMtlsAuthRequest';
import type { CreateOAuth2ClientCredsRequest as _CreateOAuth2ClientCredsRequest } from '../../../../../types/CreateOAuth2ClientCredsRequest';
import type { CreateOAuth2JwtRequest as _CreateOAuth2JwtRequest } from '../../../../../types/CreateOAuth2JwtRequest';
import type { CreatePrivateKeyJwtRequest as _CreatePrivateKeyJwtRequest } from '../../../../../types/CreatePrivateKeyJwtRequest';

export const CreateAuthConnectionsRequestBody: core.serialization.Schema<
  CreateAuthConnectionsRequestBody.Raw,
  ElevenLabs.workspace.authConnections.CreateAuthConnectionsRequestBody
> = createAuthConnectionsRequestBodyResponse;

export declare namespace CreateAuthConnectionsRequestBody {
  export type Raw =
    | CreateAuthConnectionsRequestBody.Oauth2ClientCredentials
    | CreateAuthConnectionsRequestBody.CustomHeaderAuth
    | CreateAuthConnectionsRequestBody.BasicAuth
    | CreateAuthConnectionsRequestBody.BearerAuth
    | CreateAuthConnectionsRequestBody.Oauth2Jwt
    | CreateAuthConnectionsRequestBody.PrivateKeyJwt
    | CreateAuthConnectionsRequestBody.Mtls;

  export interface Oauth2ClientCredentials extends _CreateOAuth2ClientCredsRequest.Raw {
    auth_type: 'oauth2_client_credentials';
  }
  export interface CustomHeaderAuth extends _CreateCustomHeaderAuthRequest.Raw {
    auth_type: 'custom_header_auth';
  }
  export interface BasicAuth extends _CreateBasicAuthRequest.Raw {
    auth_type: 'basic_auth';
  }
  export interface BearerAuth extends _CreateBearerAuthRequest.Raw {
    auth_type: 'bearer_auth';
  }
  export interface Oauth2Jwt extends _CreateOAuth2JwtRequest.Raw {
    auth_type: 'oauth2_jwt';
  }
  export interface PrivateKeyJwt extends _CreatePrivateKeyJwtRequest.Raw {
    auth_type: 'private_key_jwt';
  }
  export interface Mtls extends _CreateMtlsAuthRequest.Raw {
    auth_type: 'mtls';
  }
}
