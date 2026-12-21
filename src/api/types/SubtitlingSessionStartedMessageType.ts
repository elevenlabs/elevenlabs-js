import * as core from '../../core';

export const SubtitlingSessionStartedMessageType = {
  SessionStarted: 'session_started',
} as const;

export type SubtitlingSessionStartedMessageType =
  (typeof SubtitlingSessionStartedMessageType)[keyof typeof SubtitlingSessionStartedMessageType];

export const subtitlingSessionStartedMessageType: core.serialization.Schema<
  any,
  SubtitlingSessionStartedMessageType
> = core.serialization.stringLiteral('session_started');
