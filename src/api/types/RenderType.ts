import * as core from '../../core';

export const RenderType = {
  Mp4: 'mp4',
  Aac: 'aac',
  Mp3: 'mp3',
  Wav: 'wav',
  Aaf: 'aaf',
  TracksZip: 'tracks_zip',
  ClipsZip: 'clips_zip',
  Zip: 'zip',
} as const;

export type RenderType = (typeof RenderType)[keyof typeof RenderType];

export const renderType: core.serialization.Schema<any, RenderType> = core.serialization.enum_([
  'mp4',
  'aac',
  'mp3',
  'wav',
  'aaf',
  'tracks_zip',
  'clips_zip',
  'zip',
]);
