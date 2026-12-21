import * as core from '../../core';

export const BackgroundSoundSourceType = {
  Preset: 'preset',
} as const;

export type BackgroundSoundSourceType =
  (typeof BackgroundSoundSourceType)[keyof typeof BackgroundSoundSourceType];

export const backgroundSoundSourceType: core.serialization.Schema<any, BackgroundSoundSourceType> =
  core.serialization.stringLiteral('preset');
