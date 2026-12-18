import * as core from '../../core';

export const TranslateAuthErrorMessageType = {
  AuthError: 'auth_error',
} as const;

export type TranslateAuthErrorMessageType =
  (typeof TranslateAuthErrorMessageType)[keyof typeof TranslateAuthErrorMessageType];

export const translateAuthErrorMessageType: core.serialization.Schema<
  any,
  TranslateAuthErrorMessageType
> = core.serialization.stringLiteral('auth_error');
