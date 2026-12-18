import * as core from '../../core';

export const AudioInputPacing = {
  Realtime: 'realtime',
  Bursty: 'bursty',
} as const;

export type AudioInputPacing = (typeof AudioInputPacing)[keyof typeof AudioInputPacing];

export const audioInputPacing: core.serialization.Schema<any, AudioInputPacing> =
  core.serialization.enum_(['realtime', 'bursty']);
