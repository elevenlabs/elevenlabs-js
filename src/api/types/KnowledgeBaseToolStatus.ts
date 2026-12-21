import * as core from '../../core';

export const KnowledgeBaseToolStatus = {
  Success: 'success',
  NoMatchingDocuments: 'no_matching_documents',
  NoResults: 'no_results',
} as const;

export type KnowledgeBaseToolStatus =
  (typeof KnowledgeBaseToolStatus)[keyof typeof KnowledgeBaseToolStatus];

export const knowledgeBaseToolStatus: core.serialization.Schema<any, KnowledgeBaseToolStatus> =
  core.serialization.enum_(['success', 'no_matching_documents', 'no_results']);
