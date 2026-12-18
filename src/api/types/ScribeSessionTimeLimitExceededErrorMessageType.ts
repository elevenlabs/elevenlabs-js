import * as core from '../../core';

export const ScribeSessionTimeLimitExceededErrorMessageType = {
  SessionTimeLimitExceeded: 'session_time_limit_exceeded',
} as const;

export type ScribeSessionTimeLimitExceededErrorMessageType =
  (typeof ScribeSessionTimeLimitExceededErrorMessageType)[keyof typeof ScribeSessionTimeLimitExceededErrorMessageType];

export const scribeSessionTimeLimitExceededErrorMessageType: core.serialization.Schema<
  any,
  ScribeSessionTimeLimitExceededErrorMessageType
> = core.serialization.stringLiteral('session_time_limit_exceeded');
