import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fileIdSourceRequest, fileIdSourceResponse } from '../../api/types/FileIdSource';
import type { FileIdSourceType } from './FileIdSourceType';

export const FileIdSource: core.serialization.Schema<FileIdSource.Raw, ElevenLabs.FileIdSource> =
  fileIdSourceResponse as unknown as core.serialization.Schema<
    FileIdSource.Raw,
    ElevenLabs.FileIdSource
  >;

export declare namespace FileIdSource {
  export interface Raw {
    type: FileIdSourceType.Raw;
    file_id: string;
  }
}
