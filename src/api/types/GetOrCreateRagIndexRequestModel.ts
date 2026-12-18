import * as core from '../../core';
import { EmbeddingModelEnum, embeddingModelEnum } from './EmbeddingModelEnum';

export interface GetOrCreateRagIndexRequestModel {
  /** ID of the knowledgebase document for which to retrieve the index */
  documentId: string;
  /** Whether to create the RAG index if it does not exist */
  createIfMissing: boolean;
  model: EmbeddingModelEnum;
}
/**
 * zurg schema for the GetOrCreateRagIndexRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getOrCreateRagIndexRequestModel: core.serialization.Schema<
  any,
  GetOrCreateRagIndexRequestModel
> = core.serialization.object({
  documentId: core.serialization.property('document_id', core.serialization.string()),
  createIfMissing: core.serialization.property('create_if_missing', core.serialization.boolean()),
  model: core.serialization.lazy(() => embeddingModelEnum),
});
export const getOrCreateRagIndexRequestModelResponse = getOrCreateRagIndexRequestModel;
export const getOrCreateRagIndexRequestModelRequest = getOrCreateRagIndexRequestModel;
