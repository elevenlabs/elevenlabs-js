import * as core from '../../../../core';

export const AudioIsolationStreamRequestFileFormat = {
  PcmS16Le16: 'pcm_s16le_16',
  Other: 'other',
} as const;

export type AudioIsolationStreamRequestFileFormat =
  (typeof AudioIsolationStreamRequestFileFormat)[keyof typeof AudioIsolationStreamRequestFileFormat];

export const audioIsolationStreamRequestFileFormat: core.serialization.Schema<
  any,
  AudioIsolationStreamRequestFileFormat
> = core.serialization.enum_(['pcm_s16le_16', 'other']);
