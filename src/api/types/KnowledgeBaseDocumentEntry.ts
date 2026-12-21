import * as core from '../../core';
import {
  KnowledgeBaseDocumentEntryType,
  knowledgeBaseDocumentEntryType,
} from './KnowledgeBaseDocumentEntryType';

export interface KnowledgeBaseDocumentEntry {
  type: 'document';
  documentId: string;
  content: string;
  /** Whether the document was cut to the configured character limit. */
  truncated?: boolean;
}
/**
 * zurg schema for the KnowledgeBaseDocumentEntry model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseDocumentEntry: core.serialization.Schema<
  any,
  KnowledgeBaseDocumentEntry
> = core.serialization.object({
  documentId: core.serialization.property('document_id', core.serialization.string()),
  content: core.serialization.string(),
  truncated: core.serialization.boolean().optional(),
}) as unknown as core.serialization.Schema<any, KnowledgeBaseDocumentEntry>;
export const knowledgeBaseDocumentEntryResponse = knowledgeBaseDocumentEntry;
export const knowledgeBaseDocumentEntryRequest = knowledgeBaseDocumentEntry;
