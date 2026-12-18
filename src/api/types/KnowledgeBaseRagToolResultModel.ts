import * as core from '../../core';
import {
  KnowledgeBaseRagToolStatus,
  knowledgeBaseRagToolStatus,
} from './KnowledgeBaseRagToolStatus';
import {
  KnowledgeBaseRagChunkModel,
  knowledgeBaseRagChunkModel,
} from './KnowledgeBaseRagChunkModel';

export interface KnowledgeBaseRagToolResultModel {
  status?: KnowledgeBaseRagToolStatus;
  /** Number of relevant chunks retrieved */
  chunkCount?: number;
  /** Human-readable status for the LLM about the search results */
  message?: string;
  /** Retrieved chunks; populated only in the rag-result-in-tool-result mode */
  chunks?: KnowledgeBaseRagChunkModel[];
}
/**
 * zurg schema for the KnowledgeBaseRagToolResultModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseRagToolResultModel: core.serialization.Schema<
  any,
  KnowledgeBaseRagToolResultModel
> = core.serialization.object({
  status: core.serialization.lazy(() => knowledgeBaseRagToolStatus).optional(),
  chunkCount: core.serialization.property('chunk_count', core.serialization.number().optional()),
  message: core.serialization.string().optional(),
  chunks: core.serialization
    .list(core.serialization.lazy(() => knowledgeBaseRagChunkModel))
    .optional(),
});
export const knowledgeBaseRagToolResultModelResponse = knowledgeBaseRagToolResultModel;
export const knowledgeBaseRagToolResultModelRequest = knowledgeBaseRagToolResultModel;
