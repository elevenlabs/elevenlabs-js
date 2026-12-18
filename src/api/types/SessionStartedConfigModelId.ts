import * as core from '../../core';

export const SessionStartedConfigModelId = {
  ScribeV2Realtime: 'scribe_v2_realtime',
  ScribeV3Live: 'scribe_v3_live',
} as const;

export type SessionStartedConfigModelId =
  (typeof SessionStartedConfigModelId)[keyof typeof SessionStartedConfigModelId];

export const sessionStartedConfigModelId: core.serialization.Schema<
  any,
  SessionStartedConfigModelId
> = core.serialization.enum_(['scribe_v2_realtime', 'scribe_v3_live']);
