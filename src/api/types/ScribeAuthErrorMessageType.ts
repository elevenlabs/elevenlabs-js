import * as core from '../../core';

export const ScribeAuthErrorMessageType = {
  AuthError: 'auth_error',
} as const;

export type ScribeAuthErrorMessageType =
  (typeof ScribeAuthErrorMessageType)[keyof typeof ScribeAuthErrorMessageType];

export const scribeAuthErrorMessageType: core.serialization.Schema<
  any,
  ScribeAuthErrorMessageType
> = core.serialization.stringLiteral('auth_error');
