import * as core from '../../core';

export const KnowledgeBaseRagToolStatus = {
  Success: 'success',
  NoDocuments: 'no_documents',
  NoResults: 'no_results',
} as const;

export type KnowledgeBaseRagToolStatus =
  (typeof KnowledgeBaseRagToolStatus)[keyof typeof KnowledgeBaseRagToolStatus];

export const knowledgeBaseRagToolStatus: core.serialization.Schema<
  any,
  KnowledgeBaseRagToolStatus
> = core.serialization.enum_(['success', 'no_documents', 'no_results']);
