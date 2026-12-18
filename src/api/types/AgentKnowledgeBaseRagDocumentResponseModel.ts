import * as core from '../../core';
import { ContentFormat, contentFormat } from './ContentFormat';
import { KnowledgeBaseDocumentType, knowledgeBaseDocumentType } from './KnowledgeBaseDocumentType';

export interface AgentKnowledgeBaseRagDocumentResponseModel {
  /** ID of the knowledge base document. */
  documentId: string;
  /** Name of the knowledge base document. */
  documentName: string;
  /** Tracked source URL for URL documents, or null for other document types. */
  sourceUrl?: string;
  /** Content the agent would read, cut to the maximum documents length. Empty when the document has no extractable content. */
  content: string;
  /** Whether the content was cut to the maximum documents length. */
  truncated: boolean;
  /** Canonical representation of a knowledge base document's stored content.

HTML is the legacy default; documents created before this field existed are
interpreted as HTML. */
  contentFormat: ContentFormat;
  documentType: KnowledgeBaseDocumentType;
}
/**
 * zurg schema for the AgentKnowledgeBaseRagDocumentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentKnowledgeBaseRagDocumentResponseModel: core.serialization.Schema<
  any,
  AgentKnowledgeBaseRagDocumentResponseModel
> = core.serialization.object({
  documentId: core.serialization.property('document_id', core.serialization.string()),
  documentName: core.serialization.property('document_name', core.serialization.string()),
  sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
  content: core.serialization.string(),
  truncated: core.serialization.boolean(),
  contentFormat: core.serialization.property(
    'content_format',
    core.serialization.lazy(() => contentFormat),
  ),
  documentType: core.serialization.property(
    'document_type',
    core.serialization.lazy(() => knowledgeBaseDocumentType),
  ),
});
export const agentKnowledgeBaseRagDocumentResponseModelResponse =
  agentKnowledgeBaseRagDocumentResponseModel;
export const agentKnowledgeBaseRagDocumentResponseModelRequest =
  agentKnowledgeBaseRagDocumentResponseModel;
