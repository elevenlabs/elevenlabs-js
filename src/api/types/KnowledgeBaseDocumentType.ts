import * as core from '../../core';

export const KnowledgeBaseDocumentType = {
  File: 'file',
  Url: 'url',
  Text: 'text',
  Folder: 'folder',
} as const;

export type KnowledgeBaseDocumentType =
  (typeof KnowledgeBaseDocumentType)[keyof typeof KnowledgeBaseDocumentType];

export const knowledgeBaseDocumentType: core.serialization.Schema<any, KnowledgeBaseDocumentType> =
  core.serialization.enum_(['file', 'url', 'text', 'folder']);
