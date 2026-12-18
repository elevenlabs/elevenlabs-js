import * as core from '../../core';

export const UpdateOAuth2JwtRequestTokenResponseField = {
  AccessToken: 'access_token',
  IdToken: 'id_token',
} as const;

export type UpdateOAuth2JwtRequestTokenResponseField =
  (typeof UpdateOAuth2JwtRequestTokenResponseField)[keyof typeof UpdateOAuth2JwtRequestTokenResponseField];

export const updateOAuth2JwtRequestTokenResponseField: core.serialization.Schema<
  any,
  UpdateOAuth2JwtRequestTokenResponseField
> = core.serialization.enum_(['access_token', 'id_token']);
