import * as core from '../../core';
import {
  KnowledgeBaseDocumentChunkResponseModel,
  knowledgeBaseDocumentChunkResponseModel,
} from './KnowledgeBaseDocumentChunkResponseModel';

export interface KnowledgeBaseDocumentChunksResponseModel {
  chunks: KnowledgeBaseDocumentChunkResponseModel[];
  nextCursor?: string;
}
/**
 * zurg schema for the KnowledgeBaseDocumentChunksResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseDocumentChunksResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseDocumentChunksResponseModel
> = core.serialization.object({
  chunks: core.serialization.list(
    core.serialization.lazy(() => knowledgeBaseDocumentChunkResponseModel),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const knowledgeBaseDocumentChunksResponseModelResponse =
  knowledgeBaseDocumentChunksResponseModel;
export const knowledgeBaseDocumentChunksResponseModelRequest =
  knowledgeBaseDocumentChunksResponseModel;
