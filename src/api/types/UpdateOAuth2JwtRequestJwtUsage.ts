import * as core from '../../core';

export const UpdateOAuth2JwtRequestJwtUsage = {
  AuthorizationGrant: 'authorization_grant',
  ClientAuthentication: 'client_authentication',
} as const;

export type UpdateOAuth2JwtRequestJwtUsage =
  (typeof UpdateOAuth2JwtRequestJwtUsage)[keyof typeof UpdateOAuth2JwtRequestJwtUsage];

export const updateOAuth2JwtRequestJwtUsage: core.serialization.Schema<
  any,
  UpdateOAuth2JwtRequestJwtUsage
> = core.serialization.enum_(['authorization_grant', 'client_authentication']);
