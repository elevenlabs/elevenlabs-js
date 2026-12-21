import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fileInputMimeType } from '../../api/types/FileInputMimeType';

export const FileInputMimeType: core.serialization.Schema<
  FileInputMimeType.Raw,
  ElevenLabs.FileInputMimeType
> = fileInputMimeType;

export declare namespace FileInputMimeType {
  export type Raw =
    | 'image/png'
    | 'image/jpeg'
    | 'image/gif'
    | 'image/webp'
    | 'application/pdf'
    | 'text/plain';
}
