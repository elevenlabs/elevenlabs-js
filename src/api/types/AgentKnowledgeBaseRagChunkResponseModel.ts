import * as core from '../../core';
import { ContentFormat, contentFormat } from './ContentFormat';
import { KnowledgeBaseDocumentType, knowledgeBaseDocumentType } from './KnowledgeBaseDocumentType';

export interface AgentKnowledgeBaseRagChunkResponseModel {
  /** ID of the source knowledge base document. */
  documentId: string;
  /** Name of the source knowledge base document. */
  documentName: string;
  /** Tracked source URL for URL documents, or null for other document types. */
  sourceUrl?: string;
  /** ID of the retrieved chunk. */
  chunkId: string;
  /** Text content of the retrieved chunk. */
  text: string;
  /** Similarity distance when exposed by the retrieval strategy. */
  vectorDistance?: number;
  /** Canonical representation of a knowledge base document's stored content.

HTML is the legacy default; documents created before this field existed are
interpreted as HTML. */
  contentFormat: ContentFormat;
  documentType: KnowledgeBaseDocumentType;
}
/**
 * zurg schema for the AgentKnowledgeBaseRagChunkResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentKnowledgeBaseRagChunkResponseModel: core.serialization.Schema<
  any,
  AgentKnowledgeBaseRagChunkResponseModel
> = core.serialization.object({
  documentId: core.serialization.property('document_id', core.serialization.string()),
  documentName: core.serialization.property('document_name', core.serialization.string()),
  sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
  chunkId: core.serialization.property('chunk_id', core.serialization.string()),
  text: core.serialization.string(),
  vectorDistance: core.serialization.property(
    'vector_distance',
    core.serialization.number().optional(),
  ),
  contentFormat: core.serialization.property(
    'content_format',
    core.serialization.lazy(() => contentFormat),
  ),
  documentType: core.serialization.property(
    'document_type',
    core.serialization.lazy(() => knowledgeBaseDocumentType),
  ),
});
export const agentKnowledgeBaseRagChunkResponseModelResponse =
  agentKnowledgeBaseRagChunkResponseModel;
export const agentKnowledgeBaseRagChunkResponseModelRequest =
  agentKnowledgeBaseRagChunkResponseModel;
