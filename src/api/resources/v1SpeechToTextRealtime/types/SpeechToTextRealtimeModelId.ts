import * as core from '../../../../core';

export const SpeechToTextRealtimeModelId = {
  ScribeV2Realtime: 'scribe_v2_realtime',
  ScribeV3Live: 'scribe_v3_live',
} as const;

export type SpeechToTextRealtimeModelId =
  (typeof SpeechToTextRealtimeModelId)[keyof typeof SpeechToTextRealtimeModelId];

export const speechToTextRealtimeModelId: core.serialization.Schema<
  any,
  SpeechToTextRealtimeModelId
> = core.serialization.enum_(['scribe_v2_realtime', 'scribe_v3_live']);
