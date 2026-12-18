import * as core from '../../core';

export const CreateOAuth2JwtRequestJwtUsage = {
  AuthorizationGrant: 'authorization_grant',
  ClientAuthentication: 'client_authentication',
} as const;

export type CreateOAuth2JwtRequestJwtUsage =
  (typeof CreateOAuth2JwtRequestJwtUsage)[keyof typeof CreateOAuth2JwtRequestJwtUsage];

export const createOAuth2JwtRequestJwtUsage: core.serialization.Schema<
  any,
  CreateOAuth2JwtRequestJwtUsage
> = core.serialization.enum_(['authorization_grant', 'client_authentication']);
