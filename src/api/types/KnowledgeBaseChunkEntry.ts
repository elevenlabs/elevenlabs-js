import * as core from '../../core';
import {
  KnowledgeBaseChunkEntryType,
  knowledgeBaseChunkEntryType,
} from './KnowledgeBaseChunkEntryType';

export interface KnowledgeBaseChunkEntry {
  type: 'chunk';
  documentId: string;
  content: string;
  sourceUrl?: string;
}
/**
 * zurg schema for the KnowledgeBaseChunkEntry model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseChunkEntry: core.serialization.Schema<any, KnowledgeBaseChunkEntry> =
  core.serialization.object({
    documentId: core.serialization.property('document_id', core.serialization.string()),
    content: core.serialization.string(),
    sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
  }) as unknown as core.serialization.Schema<any, KnowledgeBaseChunkEntry>;
export const knowledgeBaseChunkEntryResponse = knowledgeBaseChunkEntry;
export const knowledgeBaseChunkEntryRequest = knowledgeBaseChunkEntry;
