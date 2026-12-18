import * as core from '../../core';

export const SubtitlingAuthErrorMessageType = {
  AuthError: 'auth_error',
} as const;

export type SubtitlingAuthErrorMessageType =
  (typeof SubtitlingAuthErrorMessageType)[keyof typeof SubtitlingAuthErrorMessageType];

export const subtitlingAuthErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingAuthErrorMessageType
> = core.serialization.stringLiteral('auth_error');
