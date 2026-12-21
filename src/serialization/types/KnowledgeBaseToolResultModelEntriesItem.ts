import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseToolResultModelEntriesItemRequest,
  knowledgeBaseToolResultModelEntriesItemResponse,
} from '../../api/types/KnowledgeBaseToolResultModelEntriesItem';
import type { KnowledgeBaseChunkEntry as _KnowledgeBaseChunkEntry } from './KnowledgeBaseChunkEntry';
import type { KnowledgeBaseDocumentEntry as _KnowledgeBaseDocumentEntry } from './KnowledgeBaseDocumentEntry';

export const KnowledgeBaseToolResultModelEntriesItem: core.serialization.Schema<
  KnowledgeBaseToolResultModelEntriesItem.Raw,
  ElevenLabs.KnowledgeBaseToolResultModelEntriesItem
> = knowledgeBaseToolResultModelEntriesItemResponse;

export declare namespace KnowledgeBaseToolResultModelEntriesItem {
  export type Raw =
    | KnowledgeBaseToolResultModelEntriesItem.Document
    | KnowledgeBaseToolResultModelEntriesItem.Chunk;

  export interface Document extends _KnowledgeBaseDocumentEntry.Raw {
    type: 'document';
  }
  export interface Chunk extends _KnowledgeBaseChunkEntry.Raw {
    type: 'chunk';
  }
}
