import * as core from '../../../../../../core';

export const MusicConcurrencyLimit2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type MusicConcurrencyLimit2 =
  (typeof MusicConcurrencyLimit2)[keyof typeof MusicConcurrencyLimit2];

export const musicConcurrencyLimit2: core.serialization.Schema<any, MusicConcurrencyLimit2> =
  core.serialization.enum_(['clear', 'no_update']);
