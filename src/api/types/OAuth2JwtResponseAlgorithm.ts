import * as core from '../../core';

export const OAuth2JwtResponseAlgorithm = {
  Hs256: 'HS256',
  Hs384: 'HS384',
  Hs512: 'HS512',
  Rs256: 'RS256',
  Rs384: 'RS384',
  Rs512: 'RS512',
  Ps256: 'PS256',
  Ps384: 'PS384',
  Ps512: 'PS512',
} as const;

export type OAuth2JwtResponseAlgorithm =
  (typeof OAuth2JwtResponseAlgorithm)[keyof typeof OAuth2JwtResponseAlgorithm];

export const oAuth2JwtResponseAlgorithm: core.serialization.Schema<
  any,
  OAuth2JwtResponseAlgorithm
> = core.serialization.enum_([
  'HS256',
  'HS384',
  'HS512',
  'RS256',
  'RS384',
  'RS512',
  'PS256',
  'PS384',
  'PS512',
]);
