import * as core from '../../core';

export const MusicOutputFormat2 = {
  Auto: 'auto',
} as const;

export type MusicOutputFormat2 = (typeof MusicOutputFormat2)[keyof typeof MusicOutputFormat2];

export const musicOutputFormat2: core.serialization.Schema<any, MusicOutputFormat2> =
  core.serialization.stringLiteral('auto');
