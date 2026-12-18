import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { fileIdSourceType } from '../../api/types/FileIdSourceType';

export const FileIdSourceType: core.serialization.Schema<
  FileIdSourceType.Raw,
  ElevenLabs.FileIdSourceType
> = fileIdSourceType;

export declare namespace FileIdSourceType {
  export type Raw = 'file_id';
}
