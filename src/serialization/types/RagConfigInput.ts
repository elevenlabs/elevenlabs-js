import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ragConfigInputRequest, ragConfigInputResponse } from '../../api/types/RagConfigInput';
import type { EmbeddingModelEnum } from './EmbeddingModelEnum';
import type { KnowledgeBaseToolInfo } from './KnowledgeBaseToolInfo';

export const RagConfigInput: core.serialization.Schema<
  RagConfigInput.Raw,
  ElevenLabs.RagConfigInput
> = ragConfigInputResponse;

export declare namespace RagConfigInput {
  export interface Raw {
    enabled?: boolean | null;
    embedding_model?: EmbeddingModelEnum.Raw | null;
    max_vector_distance?: number | null;
    max_documents_length?: number | null;
    max_retrieved_rag_chunks_count?: number | null;
    num_candidates?: number | null;
    query_rewrite_prompt_override?: string | null;
    knowledge_base_tool_info?: KnowledgeBaseToolInfo.Raw | null;
    include_source_urls?: boolean | null;
  }
}
