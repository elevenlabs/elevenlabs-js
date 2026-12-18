import * as core from '../../core';

export const FileInputMimeType = {
  ImagePng: 'image/png',
  ImageJpeg: 'image/jpeg',
  ImageGif: 'image/gif',
  ImageWebp: 'image/webp',
  ApplicationPdf: 'application/pdf',
  TextPlain: 'text/plain',
} as const;

export type FileInputMimeType = (typeof FileInputMimeType)[keyof typeof FileInputMimeType];

export const fileInputMimeType: core.serialization.Schema<any, FileInputMimeType> =
  core.serialization.enum_([
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'application/pdf',
    'text/plain',
  ]);
