import * as core from '../../core';

export const MultimodalMessageFileType = {
  FileInput: 'file_input',
} as const;

export type MultimodalMessageFileType =
  (typeof MultimodalMessageFileType)[keyof typeof MultimodalMessageFileType];

export const multimodalMessageFileType: core.serialization.Schema<any, MultimodalMessageFileType> =
  core.serialization.stringLiteral('file_input');
