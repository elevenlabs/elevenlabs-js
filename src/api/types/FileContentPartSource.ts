import * as core from '../../core';
import { Base64FileSource as _Base64FileSource, base64FileSource } from './Base64FileSource';
import { FileIdSource as _FileIdSource, fileIdSource } from './FileIdSource';

export type FileContentPartSource = FileContentPartSource.Base64 | FileContentPartSource.FileId;

export namespace FileContentPartSource {
  export interface Base64 extends _Base64FileSource {
    type: 'base64';
  }
  export interface FileId extends _FileIdSource {
    type: 'file_id';
  }
}

export const fileContentPartSource: core.serialization.Schema<any, FileContentPartSource> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    base64: core.serialization.lazyObject(
      () => base64FileSource as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    file_id: core.serialization.lazyObject(
      () => fileIdSource as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const fileContentPartSourceResponse = fileContentPartSource;
export const fileContentPartSourceRequest = fileContentPartSource;
