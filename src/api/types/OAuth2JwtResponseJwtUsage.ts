import * as core from '../../core';

export const OAuth2JwtResponseJwtUsage = {
  AuthorizationGrant: 'authorization_grant',
  ClientAuthentication: 'client_authentication',
} as const;

export type OAuth2JwtResponseJwtUsage =
  (typeof OAuth2JwtResponseJwtUsage)[keyof typeof OAuth2JwtResponseJwtUsage];

export const oAuth2JwtResponseJwtUsage: core.serialization.Schema<any, OAuth2JwtResponseJwtUsage> =
  core.serialization.enum_(['authorization_grant', 'client_authentication']);
