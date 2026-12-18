import * as core from '../../core';

export const GetKnowledgeBaseFolderResponseModelType = {
  Folder: 'folder',
} as const;

export type GetKnowledgeBaseFolderResponseModelType =
  (typeof GetKnowledgeBaseFolderResponseModelType)[keyof typeof GetKnowledgeBaseFolderResponseModelType];

export const getKnowledgeBaseFolderResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseFolderResponseModelType
> = core.serialization.stringLiteral('folder');
