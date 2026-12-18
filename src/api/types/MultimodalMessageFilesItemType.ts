import * as core from '../../core';

export const MultimodalMessageFilesItemType = {
  FileInput: 'file_input',
} as const;

export type MultimodalMessageFilesItemType =
  (typeof MultimodalMessageFilesItemType)[keyof typeof MultimodalMessageFilesItemType];

export const multimodalMessageFilesItemType: core.serialization.Schema<
  any,
  MultimodalMessageFilesItemType
> = core.serialization.stringLiteral('file_input');
