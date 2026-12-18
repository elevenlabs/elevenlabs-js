import * as core from '../../core';

export const MusicGenerationMode = {
  Track: 'track',
  Loop: 'loop',
  Ambience: 'ambience',
  VideoToMusic: 'video_to_music',
} as const;

export type MusicGenerationMode = (typeof MusicGenerationMode)[keyof typeof MusicGenerationMode];

export const musicGenerationMode: core.serialization.Schema<any, MusicGenerationMode> =
  core.serialization.enum_(['track', 'loop', 'ambience', 'video_to_music']);
