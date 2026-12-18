import * as core from '../../../../core';

export const AudioIsolationRequestFileFormat = {
  PcmS16Le16: 'pcm_s16le_16',
  Other: 'other',
} as const;

export type AudioIsolationRequestFileFormat =
  (typeof AudioIsolationRequestFileFormat)[keyof typeof AudioIsolationRequestFileFormat];

export const audioIsolationRequestFileFormat: core.serialization.Schema<
  any,
  AudioIsolationRequestFileFormat
> = core.serialization.enum_(['pcm_s16le_16', 'other']);
