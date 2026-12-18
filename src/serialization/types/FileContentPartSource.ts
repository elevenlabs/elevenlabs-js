import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  fileContentPartSourceRequest,
  fileContentPartSourceResponse,
} from '../../api/types/FileContentPartSource';
import type { Base64FileSource as _Base64FileSource } from './Base64FileSource';
import type { FileIdSource as _FileIdSource } from './FileIdSource';

export const FileContentPartSource: core.serialization.Schema<
  FileContentPartSource.Raw,
  ElevenLabs.FileContentPartSource
> = fileContentPartSourceResponse;

export declare namespace FileContentPartSource {
  export type Raw = FileContentPartSource.Base64 | FileContentPartSource.FileId;

  export interface Base64 extends _Base64FileSource.Raw {
    type: 'base64';
  }
  export interface FileId extends _FileIdSource.Raw {
    type: 'file_id';
  }
}
