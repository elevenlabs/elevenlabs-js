import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateAuthConnectionsRequestBodyRequest,
  updateAuthConnectionsRequestBodyResponse,
} from '../../../../../../api/resources/workspace/resources/authConnections/types/UpdateAuthConnectionsRequestBody';
import type { UpdateBasicAuthRequest as _UpdateBasicAuthRequest } from '../../../../../types/UpdateBasicAuthRequest';
import type { UpdateBearerAuthRequest as _UpdateBearerAuthRequest } from '../../../../../types/UpdateBearerAuthRequest';
import type { UpdateMtlsAuthRequest as _UpdateMtlsAuthRequest } from '../../../../../types/UpdateMtlsAuthRequest';
import type { UpdateOAuth2ClientCredsRequest as _UpdateOAuth2ClientCredsRequest } from '../../../../../types/UpdateOAuth2ClientCredsRequest';
import type { UpdateOAuth2JwtRequest as _UpdateOAuth2JwtRequest } from '../../../../../types/UpdateOAuth2JwtRequest';

export const UpdateAuthConnectionsRequestBody: core.serialization.Schema<
  UpdateAuthConnectionsRequestBody.Raw,
  ElevenLabs.workspace.authConnections.UpdateAuthConnectionsRequestBody
> = updateAuthConnectionsRequestBodyResponse;

export declare namespace UpdateAuthConnectionsRequestBody {
  export type Raw =
    | UpdateAuthConnectionsRequestBody.Oauth2ClientCredentials
    | UpdateAuthConnectionsRequestBody.BasicAuth
    | UpdateAuthConnectionsRequestBody.BearerAuth
    | UpdateAuthConnectionsRequestBody.Oauth2Jwt
    | UpdateAuthConnectionsRequestBody.Mtls;

  export interface Oauth2ClientCredentials extends _UpdateOAuth2ClientCredsRequest.Raw {
    auth_type: 'oauth2_client_credentials';
  }
  export interface BasicAuth extends _UpdateBasicAuthRequest.Raw {
    auth_type: 'basic_auth';
  }
  export interface BearerAuth extends _UpdateBearerAuthRequest.Raw {
    auth_type: 'bearer_auth';
  }
  export interface Oauth2Jwt extends _UpdateOAuth2JwtRequest.Raw {
    auth_type: 'oauth2_jwt';
  }
  export interface Mtls extends _UpdateMtlsAuthRequest.Raw {
    auth_type: 'mtls';
  }
}
