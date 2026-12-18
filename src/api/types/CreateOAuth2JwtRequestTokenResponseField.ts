import * as core from '../../core';

export const CreateOAuth2JwtRequestTokenResponseField = {
  AccessToken: 'access_token',
  IdToken: 'id_token',
} as const;

export type CreateOAuth2JwtRequestTokenResponseField =
  (typeof CreateOAuth2JwtRequestTokenResponseField)[keyof typeof CreateOAuth2JwtRequestTokenResponseField];

export const createOAuth2JwtRequestTokenResponseField: core.serialization.Schema<
  any,
  CreateOAuth2JwtRequestTokenResponseField
> = core.serialization.enum_(['access_token', 'id_token']);
