import * as core from '../../core';
import { RagChunkMetadata, ragChunkMetadata } from './RagChunkMetadata';
import { EmbeddingModelEnum, embeddingModelEnum } from './EmbeddingModelEnum';

export interface RagRetrievalInfo {
  chunks: RagChunkMetadata[];
  embeddingModel: EmbeddingModelEnum;
  retrievalQuery: string;
  ragLatencySecs: number;
  usedChunkIds?: string[];
}
/**
 * zurg schema for the RagRetrievalInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragRetrievalInfo: core.serialization.Schema<any, RagRetrievalInfo> =
  core.serialization.object({
    chunks: core.serialization.list(core.serialization.lazy(() => ragChunkMetadata)),
    embeddingModel: core.serialization.property(
      'embedding_model',
      core.serialization.lazy(() => embeddingModelEnum),
    ),
    retrievalQuery: core.serialization.property('retrieval_query', core.serialization.string()),
    ragLatencySecs: core.serialization.property('rag_latency_secs', core.serialization.number()),
    usedChunkIds: core.serialization.property(
      'used_chunk_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
  });
export const ragRetrievalInfoResponse = ragRetrievalInfo;
export const ragRetrievalInfoRequest = ragRetrievalInfo;
