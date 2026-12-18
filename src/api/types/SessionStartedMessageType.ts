import * as core from '../../core';

export const SessionStartedMessageType = {
  SessionStarted: 'session_started',
} as const;

export type SessionStartedMessageType =
  (typeof SessionStartedMessageType)[keyof typeof SessionStartedMessageType];

export const sessionStartedMessageType: core.serialization.Schema<any, SessionStartedMessageType> =
  core.serialization.stringLiteral('session_started');
