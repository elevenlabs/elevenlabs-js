import * as core from '../../core';

export const CreateOAuth2JwtRequestAlgorithm = {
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

export type CreateOAuth2JwtRequestAlgorithm =
  (typeof CreateOAuth2JwtRequestAlgorithm)[keyof typeof CreateOAuth2JwtRequestAlgorithm];

export const createOAuth2JwtRequestAlgorithm: core.serialization.Schema<
  any,
  CreateOAuth2JwtRequestAlgorithm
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
