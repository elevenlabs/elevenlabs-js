import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseDocumentEntryRequest,
  knowledgeBaseDocumentEntryResponse,
} from '../../api/types/KnowledgeBaseDocumentEntry';
import type { KnowledgeBaseDocumentEntryType } from './KnowledgeBaseDocumentEntryType';

export const KnowledgeBaseDocumentEntry: core.serialization.Schema<
  KnowledgeBaseDocumentEntry.Raw,
  ElevenLabs.KnowledgeBaseDocumentEntry
> = knowledgeBaseDocumentEntryResponse as unknown as core.serialization.Schema<
  KnowledgeBaseDocumentEntry.Raw,
  ElevenLabs.KnowledgeBaseDocumentEntry
>;

export declare namespace KnowledgeBaseDocumentEntry {
  export interface Raw {
    type: KnowledgeBaseDocumentEntryType.Raw;
    document_id: string;
    content: string;
    truncated?: boolean | null;
  }
}
