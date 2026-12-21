import * as core from '../../core';

export interface KnowledgeBaseDocumentChunkResponseModel {
  id: string;
  name: string;
  content: string;
}
/**
 * zurg schema for the KnowledgeBaseDocumentChunkResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseDocumentChunkResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseDocumentChunkResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  content: core.serialization.string(),
});
export const knowledgeBaseDocumentChunkResponseModelResponse =
  knowledgeBaseDocumentChunkResponseModel;
export const knowledgeBaseDocumentChunkResponseModelRequest =
  knowledgeBaseDocumentChunkResponseModel;
