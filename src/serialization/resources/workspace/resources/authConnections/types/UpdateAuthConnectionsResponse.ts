import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateAuthConnectionsResponseRequest,
  updateAuthConnectionsResponseResponse,
} from '../../../../../../api/resources/workspace/resources/authConnections/types/UpdateAuthConnectionsResponse';
import type { ApiIntegrationOAuth2AuthCodeResponse as _ApiIntegrationOAuth2AuthCodeResponse } from '../../../../../types/ApiIntegrationOAuth2AuthCodeResponse';
import type { ApiIntegrationOAuth2CustomAppResponse as _ApiIntegrationOAuth2CustomAppResponse } from '../../../../../types/ApiIntegrationOAuth2CustomAppResponse';
import type { BasicAuthResponse as _BasicAuthResponse } from '../../../../../types/BasicAuthResponse';
import type { BearerAuthResponse as _BearerAuthResponse } from '../../../../../types/BearerAuthResponse';
import type { CustomHeaderAuthResponse as _CustomHeaderAuthResponse } from '../../../../../types/CustomHeaderAuthResponse';
import type { MtlsAuthResponse as _MtlsAuthResponse } from '../../../../../types/MtlsAuthResponse';
import type { OAuth2ClientCredsResponse as _OAuth2ClientCredsResponse } from '../../../../../types/OAuth2ClientCredsResponse';
import type { OAuth2JwtResponse as _OAuth2JwtResponse } from '../../../../../types/OAuth2JwtResponse';
import type { OAuth2PasswordGrantResponse as _OAuth2PasswordGrantResponse } from '../../../../../types/OAuth2PasswordGrantResponse';
import type { PrivateKeyJwtResponse as _PrivateKeyJwtResponse } from '../../../../../types/PrivateKeyJwtResponse';
import type { RefreshTokenAuthResponse as _RefreshTokenAuthResponse } from '../../../../../types/RefreshTokenAuthResponse';
import type { SlackBotAuthResponse as _SlackBotAuthResponse } from '../../../../../types/SlackBotAuthResponse';
import type { UrlSecretAuthResponse as _UrlSecretAuthResponse } from '../../../../../types/UrlSecretAuthResponse';
import type { WhatsAppAuthResponse as _WhatsAppAuthResponse } from '../../../../../types/WhatsAppAuthResponse';

export const UpdateAuthConnectionsResponse: core.serialization.Schema<
  UpdateAuthConnectionsResponse.Raw,
  ElevenLabs.workspace.authConnections.UpdateAuthConnectionsResponse
> = updateAuthConnectionsResponseResponse;

export declare namespace UpdateAuthConnectionsResponse {
  export type Raw =
    | UpdateAuthConnectionsResponse.Oauth2ClientCredentials
    | UpdateAuthConnectionsResponse.RefreshTokenAuth
    | UpdateAuthConnectionsResponse.Oauth2PasswordGrant
    | UpdateAuthConnectionsResponse.BasicAuth
    | UpdateAuthConnectionsResponse.BearerAuth
    | UpdateAuthConnectionsResponse.Oauth2Jwt
    | UpdateAuthConnectionsResponse.PrivateKeyJwt
    | UpdateAuthConnectionsResponse.Mtls
    | UpdateAuthConnectionsResponse.CustomHeaderAuth
    | UpdateAuthConnectionsResponse.ApiIntegrationOauth2AuthCode
    | UpdateAuthConnectionsResponse.ApiIntegrationOauth2CustomApp
    | UpdateAuthConnectionsResponse.WhatsappAuth
    | UpdateAuthConnectionsResponse.SlackBotAuth
    | UpdateAuthConnectionsResponse.UrlSecret;

  export interface Oauth2ClientCredentials extends _OAuth2ClientCredsResponse.Raw {
    auth_type: 'oauth2_client_credentials';
  }
  export interface RefreshTokenAuth extends _RefreshTokenAuthResponse.Raw {
    auth_type: 'refresh_token_auth';
  }
  export interface Oauth2PasswordGrant extends _OAuth2PasswordGrantResponse.Raw {
    auth_type: 'oauth2_password_grant';
  }
  export interface BasicAuth extends _BasicAuthResponse.Raw {
    auth_type: 'basic_auth';
  }
  export interface BearerAuth extends _BearerAuthResponse.Raw {
    auth_type: 'bearer_auth';
  }
  export interface Oauth2Jwt extends _OAuth2JwtResponse.Raw {
    auth_type: 'oauth2_jwt';
  }
  export interface PrivateKeyJwt extends _PrivateKeyJwtResponse.Raw {
    auth_type: 'private_key_jwt';
  }
  export interface Mtls extends _MtlsAuthResponse.Raw {
    auth_type: 'mtls';
  }
  export interface CustomHeaderAuth extends _CustomHeaderAuthResponse.Raw {
    auth_type: 'custom_header_auth';
  }
  export interface ApiIntegrationOauth2AuthCode extends _ApiIntegrationOAuth2AuthCodeResponse.Raw {
    auth_type: 'api_integration_oauth2_auth_code';
  }
  export interface ApiIntegrationOauth2CustomApp
    extends _ApiIntegrationOAuth2CustomAppResponse.Raw {
    auth_type: 'api_integration_oauth2_custom_app';
  }
  export interface WhatsappAuth extends _WhatsAppAuthResponse.Raw {
    auth_type: 'whatsapp_auth';
  }
  export interface SlackBotAuth extends _SlackBotAuthResponse.Raw {
    auth_type: 'slack_bot_auth';
  }
  export interface UrlSecret extends _UrlSecretAuthResponse.Raw {
    auth_type: 'url_secret';
  }
}
