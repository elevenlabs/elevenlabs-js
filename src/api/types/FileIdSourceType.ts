import * as core from '../../core';

export const FileIdSourceType = {
  FileId: 'file_id',
} as const;

export type FileIdSourceType = (typeof FileIdSourceType)[keyof typeof FileIdSourceType];

export const fileIdSourceType: core.serialization.Schema<any, FileIdSourceType> =
  core.serialization.stringLiteral('file_id');
