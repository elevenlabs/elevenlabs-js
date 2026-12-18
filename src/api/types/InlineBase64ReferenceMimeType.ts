import * as core from '../../core';

export const InlineBase64ReferenceMimeType = {
  ImageJpeg: 'image/jpeg',
  ImagePng: 'image/png',
  ImageWebp: 'image/webp',
  ImageHeic: 'image/heic',
  ImageHeif: 'image/heif',
  AudioMpeg: 'audio/mpeg',
  AudioWav: 'audio/wav',
  VideoMp4: 'video/mp4',
  VideoQuicktime: 'video/quicktime',
  VideoWebm: 'video/webm',
} as const;

export type InlineBase64ReferenceMimeType =
  (typeof InlineBase64ReferenceMimeType)[keyof typeof InlineBase64ReferenceMimeType];

export const inlineBase64ReferenceMimeType: core.serialization.Schema<
  any,
  InlineBase64ReferenceMimeType
> = core.serialization.enum_([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
  'audio/mpeg',
  'audio/wav',
  'video/mp4',
  'video/quicktime',
  'video/webm',
]);
