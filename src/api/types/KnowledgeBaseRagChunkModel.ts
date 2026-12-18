import * as core from '../../core';

export interface KnowledgeBaseRagChunkModel {
  chunkId: string;
  documentId: string;
  content: string;
}
/**
 * zurg schema for the KnowledgeBaseRagChunkModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseRagChunkModel: core.serialization.Schema<
  any,
  KnowledgeBaseRagChunkModel
> = core.serialization.object({
  chunkId: core.serialization.property('chunk_id', core.serialization.string()),
  documentId: core.serialization.property('document_id', core.serialization.string()),
  content: core.serialization.string(),
});
export const knowledgeBaseRagChunkModelResponse = knowledgeBaseRagChunkModel;
export const knowledgeBaseRagChunkModelRequest = knowledgeBaseRagChunkModel;
