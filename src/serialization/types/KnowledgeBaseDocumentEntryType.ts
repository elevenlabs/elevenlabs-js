import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseDocumentEntryType } from '../../api/types/KnowledgeBaseDocumentEntryType';

export const KnowledgeBaseDocumentEntryType: core.serialization.Schema<
  KnowledgeBaseDocumentEntryType.Raw,
  ElevenLabs.KnowledgeBaseDocumentEntryType
> = knowledgeBaseDocumentEntryType;

export declare namespace KnowledgeBaseDocumentEntryType {
  export type Raw = 'document';
}
