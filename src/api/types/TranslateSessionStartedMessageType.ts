import * as core from '../../core';

export const TranslateSessionStartedMessageType = {
  SessionStarted: 'session_started',
} as const;

export type TranslateSessionStartedMessageType =
  (typeof TranslateSessionStartedMessageType)[keyof typeof TranslateSessionStartedMessageType];

export const translateSessionStartedMessageType: core.serialization.Schema<
  any,
  TranslateSessionStartedMessageType
> = core.serialization.stringLiteral('session_started');
