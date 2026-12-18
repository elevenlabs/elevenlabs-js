import * as core from '../../../../../../core';
import {
  OAuth2ClientCredsResponse as _OAuth2ClientCredsResponse,
  oAuth2ClientCredsResponse,
} from '../../../../../types/OAuth2ClientCredsResponse';
import {
  RefreshTokenAuthResponse as _RefreshTokenAuthResponse,
  refreshTokenAuthResponse,
} from '../../../../../types/RefreshTokenAuthResponse';
import {
  OAuth2PasswordGrantResponse as _OAuth2PasswordGrantResponse,
  oAuth2PasswordGrantResponse,
} from '../../../../../types/OAuth2PasswordGrantResponse';
import {
  BasicAuthResponse as _BasicAuthResponse,
  basicAuthResponse,
} from '../../../../../types/BasicAuthResponse';
import {
  BearerAuthResponse as _BearerAuthResponse,
  bearerAuthResponse,
} from '../../../../../types/BearerAuthResponse';
import {
  OAuth2JwtResponse as _OAuth2JwtResponse,
  oAuth2JwtResponse,
} from '../../../../../types/OAuth2JwtResponse';
import {
  PrivateKeyJwtResponse as _PrivateKeyJwtResponse,
  privateKeyJwtResponse,
} from '../../../../../types/PrivateKeyJwtResponse';
import {
  MtlsAuthResponse as _MtlsAuthResponse,
  mtlsAuthResponse,
} from '../../../../../types/MtlsAuthResponse';
import {
  CustomHeaderAuthResponse as _CustomHeaderAuthResponse,
  customHeaderAuthResponse,
} from '../../../../../types/CustomHeaderAuthResponse';
import {
  ApiIntegrationOAuth2AuthCodeResponse as _ApiIntegrationOAuth2AuthCodeResponse,
  apiIntegrationOAuth2AuthCodeResponse,
} from '../../../../../types/ApiIntegrationOAuth2AuthCodeResponse';
import {
  ApiIntegrationOAuth2CustomAppResponse as _ApiIntegrationOAuth2CustomAppResponse,
  apiIntegrationOAuth2CustomAppResponse,
} from '../../../../../types/ApiIntegrationOAuth2CustomAppResponse';
import {
  WhatsAppAuthResponse as _WhatsAppAuthResponse,
  whatsAppAuthResponse,
} from '../../../../../types/WhatsAppAuthResponse';
import {
  SlackBotAuthResponse as _SlackBotAuthResponse,
  slackBotAuthResponse,
} from '../../../../../types/SlackBotAuthResponse';
import {
  UrlSecretAuthResponse as _UrlSecretAuthResponse,
  urlSecretAuthResponse,
} from '../../../../../types/UrlSecretAuthResponse';

/**
 * The type of auth connection config
 */
export type CreateAuthConnectionsResponse =
  | CreateAuthConnectionsResponse.Oauth2ClientCredentials
  | CreateAuthConnectionsResponse.RefreshTokenAuth
  | CreateAuthConnectionsResponse.Oauth2PasswordGrant
  | CreateAuthConnectionsResponse.BasicAuth
  | CreateAuthConnectionsResponse.BearerAuth
  | CreateAuthConnectionsResponse.Oauth2Jwt
  | CreateAuthConnectionsResponse.PrivateKeyJwt
  | CreateAuthConnectionsResponse.Mtls
  | CreateAuthConnectionsResponse.CustomHeaderAuth
  | CreateAuthConnectionsResponse.ApiIntegrationOauth2AuthCode
  | CreateAuthConnectionsResponse.ApiIntegrationOauth2CustomApp
  | CreateAuthConnectionsResponse.WhatsappAuth
  | CreateAuthConnectionsResponse.SlackBotAuth
  | CreateAuthConnectionsResponse.UrlSecret;

export namespace CreateAuthConnectionsResponse {
  export interface Oauth2ClientCredentials extends _OAuth2ClientCredsResponse {
    authType: 'oauth2_client_credentials';
  }
  export interface RefreshTokenAuth extends _RefreshTokenAuthResponse {
    authType: 'refresh_token_auth';
  }
  export interface Oauth2PasswordGrant extends _OAuth2PasswordGrantResponse {
    authType: 'oauth2_password_grant';
  }
  export interface BasicAuth extends _BasicAuthResponse {
    authType: 'basic_auth';
  }
  export interface BearerAuth extends _BearerAuthResponse {
    authType: 'bearer_auth';
  }
  export interface Oauth2Jwt extends _OAuth2JwtResponse {
    authType: 'oauth2_jwt';
  }
  export interface PrivateKeyJwt extends _PrivateKeyJwtResponse {
    authType: 'private_key_jwt';
  }
  export interface Mtls extends _MtlsAuthResponse {
    authType: 'mtls';
  }
  export interface CustomHeaderAuth extends _CustomHeaderAuthResponse {
    authType: 'custom_header_auth';
  }
  export interface ApiIntegrationOauth2AuthCode extends _ApiIntegrationOAuth2AuthCodeResponse {
    authType: 'api_integration_oauth2_auth_code';
  }
  export interface ApiIntegrationOauth2CustomApp extends _ApiIntegrationOAuth2CustomAppResponse {
    authType: 'api_integration_oauth2_custom_app';
  }
  export interface WhatsappAuth extends _WhatsAppAuthResponse {
    authType: 'whatsapp_auth';
  }
  export interface SlackBotAuth extends _SlackBotAuthResponse {
    authType: 'slack_bot_auth';
  }
  export interface UrlSecret extends _UrlSecretAuthResponse {
    authType: 'url_secret';
  }
}

export const createAuthConnectionsResponse: core.serialization.Schema<
  any,
  CreateAuthConnectionsResponse
> = core.serialization.union(core.serialization.discriminant('authType', 'auth_type'), {
  oauth2_client_credentials: core.serialization.lazyObject(
    () => oAuth2ClientCredsResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  refresh_token_auth: core.serialization.lazyObject(
    () => refreshTokenAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  oauth2_password_grant: core.serialization.lazyObject(
    () => oAuth2PasswordGrantResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  basic_auth: core.serialization.lazyObject(
    () => basicAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  bearer_auth: core.serialization.lazyObject(
    () => bearerAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  oauth2_jwt: core.serialization.lazyObject(
    () => oAuth2JwtResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  private_key_jwt: core.serialization.lazyObject(
    () => privateKeyJwtResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  mtls: core.serialization.lazyObject(
    () => mtlsAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  custom_header_auth: core.serialization.lazyObject(
    () => customHeaderAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  api_integration_oauth2_auth_code: core.serialization.lazyObject(
    () =>
      apiIntegrationOAuth2AuthCodeResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  api_integration_oauth2_custom_app: core.serialization.lazyObject(
    () =>
      apiIntegrationOAuth2CustomAppResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  whatsapp_auth: core.serialization.lazyObject(
    () => whatsAppAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  slack_bot_auth: core.serialization.lazyObject(
    () => slackBotAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  url_secret: core.serialization.lazyObject(
    () => urlSecretAuthResponse as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const createAuthConnectionsResponseResponse = createAuthConnectionsResponse;
export const createAuthConnectionsResponseRequest = createAuthConnectionsResponse;
