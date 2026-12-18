import * as core from '../../core';

export const GetKnowledgeBaseSummaryFolderResponseModelType = {
  Folder: 'folder',
} as const;

export type GetKnowledgeBaseSummaryFolderResponseModelType =
  (typeof GetKnowledgeBaseSummaryFolderResponseModelType)[keyof typeof GetKnowledgeBaseSummaryFolderResponseModelType];

export const getKnowledgeBaseSummaryFolderResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryFolderResponseModelType
> = core.serialization.stringLiteral('folder');
