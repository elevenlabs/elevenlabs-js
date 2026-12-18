import * as core from '../../core';

export const DubbingSessionStartedMessageType = {
  SessionStarted: 'session_started',
} as const;

export type DubbingSessionStartedMessageType =
  (typeof DubbingSessionStartedMessageType)[keyof typeof DubbingSessionStartedMessageType];

export const dubbingSessionStartedMessageType: core.serialization.Schema<
  any,
  DubbingSessionStartedMessageType
> = core.serialization.stringLiteral('session_started');
