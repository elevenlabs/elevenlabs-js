import * as core from '../../core';

export const KnowledgeBaseDocumentEntryType = {
  Document: 'document',
} as const;

export type KnowledgeBaseDocumentEntryType =
  (typeof KnowledgeBaseDocumentEntryType)[keyof typeof KnowledgeBaseDocumentEntryType];

export const knowledgeBaseDocumentEntryType: core.serialization.Schema<
  any,
  KnowledgeBaseDocumentEntryType
> = core.serialization.stringLiteral('document');
