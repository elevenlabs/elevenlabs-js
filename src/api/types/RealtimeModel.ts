import * as core from '../../core';

export const RealtimeModel = {
  ElevenRealtimeV1Mini: 'eleven_realtime_v1_mini',
  ElevenRealtimeV1Max: 'eleven_realtime_v1_max',
} as const;

export type RealtimeModel = (typeof RealtimeModel)[keyof typeof RealtimeModel];

export const realtimeModel: core.serialization.Schema<any, RealtimeModel> =
  core.serialization.enum_(['eleven_realtime_v1_mini', 'eleven_realtime_v1_max']);
