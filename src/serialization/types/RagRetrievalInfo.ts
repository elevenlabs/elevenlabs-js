import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragRetrievalInfoRequest,
  ragRetrievalInfoResponse,
} from '../../api/types/RagRetrievalInfo';
import type { EmbeddingModelEnum } from './EmbeddingModelEnum';
import type { RagChunkMetadata } from './RagChunkMetadata';

export const RagRetrievalInfo: core.serialization.Schema<
  RagRetrievalInfo.Raw,
  ElevenLabs.RagRetrievalInfo
> = ragRetrievalInfoResponse;

export declare namespace RagRetrievalInfo {
  export interface Raw {
    chunks: RagChunkMetadata.Raw[];
    embedding_model: EmbeddingModelEnum.Raw;
    retrieval_query: string;
    rag_latency_secs: number;
    used_chunk_ids?: string[] | null;
  }
}
