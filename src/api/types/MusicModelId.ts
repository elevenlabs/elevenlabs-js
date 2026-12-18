import * as core from '../../core';

export const MusicModelId = {
  MusicV1: 'music_v1',
  MusicV2: 'music_v2',
  MusicV25: 'music_v2_5',
} as const;

export type MusicModelId = (typeof MusicModelId)[keyof typeof MusicModelId];

export const musicModelId: core.serialization.Schema<any, MusicModelId> = core.serialization.enum_([
  'music_v1',
  'music_v2',
  'music_v2_5',
]);
