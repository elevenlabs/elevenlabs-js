import * as core from '../../core';

export const SingleUseTokenType = {
  RealtimeScribe: 'realtime_scribe',
  BatchScribe: 'batch_scribe',
  TtsWebsocket: 'tts_websocket',
} as const;

export type SingleUseTokenType = (typeof SingleUseTokenType)[keyof typeof SingleUseTokenType];

export const singleUseTokenType: core.serialization.Schema<any, SingleUseTokenType> =
  core.serialization.enum_(['realtime_scribe', 'batch_scribe', 'tts_websocket']);
