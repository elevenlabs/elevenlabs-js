import * as core from '../../core';

export const TranscriptPlatformEvent = {
  UserTurnTimeout: 'user_turn_timeout',
  SkipTurnWaitElapsed: 'skip_turn_wait_elapsed',
  TurnStopped: 'turn_stopped',
} as const;

export type TranscriptPlatformEvent =
  (typeof TranscriptPlatformEvent)[keyof typeof TranscriptPlatformEvent];

export const transcriptPlatformEvent: core.serialization.Schema<any, TranscriptPlatformEvent> =
  core.serialization.enum_(['user_turn_timeout', 'skip_turn_wait_elapsed', 'turn_stopped']);
