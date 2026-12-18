import * as core from '../../core';

export const OAuth2JwtResponseTokenResponseField = {
  AccessToken: 'access_token',
  IdToken: 'id_token',
} as const;

export type OAuth2JwtResponseTokenResponseField =
  (typeof OAuth2JwtResponseTokenResponseField)[keyof typeof OAuth2JwtResponseTokenResponseField];

export const oAuth2JwtResponseTokenResponseField: core.serialization.Schema<
  any,
  OAuth2JwtResponseTokenResponseField
> = core.serialization.enum_(['access_token', 'id_token']);
