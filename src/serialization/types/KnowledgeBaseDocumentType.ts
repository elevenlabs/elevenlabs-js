import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseDocumentType } from '../../api/types/KnowledgeBaseDocumentType';

export const KnowledgeBaseDocumentType: core.serialization.Schema<
  KnowledgeBaseDocumentType.Raw,
  ElevenLabs.KnowledgeBaseDocumentType
> = knowledgeBaseDocumentType;

export declare namespace KnowledgeBaseDocumentType {
  export type Raw = 'file' | 'url' | 'text' | 'folder';
}
