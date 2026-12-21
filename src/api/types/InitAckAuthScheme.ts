import * as core from '../../core';

export const InitAckAuthScheme = {
  MlDsa44: 'ml-dsa-44',
  Hs256: 'hs256',
  None: 'none',
} as const;

export type InitAckAuthScheme = (typeof InitAckAuthScheme)[keyof typeof InitAckAuthScheme];

export const initAckAuthScheme: core.serialization.Schema<any, InitAckAuthScheme> =
  core.serialization.enum_(['ml-dsa-44', 'hs256', 'none']);
