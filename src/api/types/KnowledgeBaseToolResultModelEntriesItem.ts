import * as core from '../../core';
import {
  KnowledgeBaseDocumentEntry as _KnowledgeBaseDocumentEntry,
  knowledgeBaseDocumentEntry,
} from './KnowledgeBaseDocumentEntry';
import {
  KnowledgeBaseChunkEntry as _KnowledgeBaseChunkEntry,
  knowledgeBaseChunkEntry,
} from './KnowledgeBaseChunkEntry';

export type KnowledgeBaseToolResultModelEntriesItem =
  | KnowledgeBaseToolResultModelEntriesItem.Document
  | KnowledgeBaseToolResultModelEntriesItem.Chunk;

export namespace KnowledgeBaseToolResultModelEntriesItem {
  export interface Document extends _KnowledgeBaseDocumentEntry {
    type: 'document';
  }
  export interface Chunk extends _KnowledgeBaseChunkEntry {
    type: 'chunk';
  }
}

export const knowledgeBaseToolResultModelEntriesItem: core.serialization.Schema<
  any,
  KnowledgeBaseToolResultModelEntriesItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  document: core.serialization.lazyObject(
    () => knowledgeBaseDocumentEntry as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  chunk: core.serialization.lazyObject(
    () => knowledgeBaseChunkEntry as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const knowledgeBaseToolResultModelEntriesItemResponse =
  knowledgeBaseToolResultModelEntriesItem;
export const knowledgeBaseToolResultModelEntriesItemRequest =
  knowledgeBaseToolResultModelEntriesItem;
