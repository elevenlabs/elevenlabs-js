import * as core from '../../core';

export const DubbingAuthErrorMessageType = {
  AuthError: 'auth_error',
} as const;

export type DubbingAuthErrorMessageType =
  (typeof DubbingAuthErrorMessageType)[keyof typeof DubbingAuthErrorMessageType];

export const dubbingAuthErrorMessageType: core.serialization.Schema<
  any,
  DubbingAuthErrorMessageType
> = core.serialization.stringLiteral('auth_error');
