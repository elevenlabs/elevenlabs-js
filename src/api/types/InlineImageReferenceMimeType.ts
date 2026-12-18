import * as core from '../../core';

export const InlineImageReferenceMimeType = {
  ImageJpeg: 'image/jpeg',
  ImagePng: 'image/png',
  ImageWebp: 'image/webp',
  ImageHeic: 'image/heic',
  ImageHeif: 'image/heif',
} as const;

export type InlineImageReferenceMimeType =
  (typeof InlineImageReferenceMimeType)[keyof typeof InlineImageReferenceMimeType];

export const inlineImageReferenceMimeType: core.serialization.Schema<
  any,
  InlineImageReferenceMimeType
> = core.serialization.enum_(['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']);
