import * as core from '../../core';
import { EmbeddingModelEnum, embeddingModelEnum } from './EmbeddingModelEnum';
import { KnowledgeBaseToolInfo, knowledgeBaseToolInfo } from './KnowledgeBaseToolInfo';

export interface RagConfigWorkflowOverrideOutput {
  enabled?: boolean;
  embeddingModel?: EmbeddingModelEnum;
  /** Maximum vector distance of retrieved chunks. */
  maxVectorDistance?: number;
  /** Maximum total length of document chunks retrieved from RAG. */
  maxDocumentsLength?: number;
  /** Maximum number of RAG document chunks to initially retrieve from the vector store. These are then further filtered by vector distance and total length. */
  maxRetrievedRagChunksCount?: number;
  /** Number of candidates evaluated in ANN vector search. Higher number means better results, but higher latency. Minimum recommended value is 100. If disabled, the default value is used. */
  numCandidates?: number;
  /** Custom prompt for rewriting user queries before RAG retrieval. The conversation history will be automatically appended at the end. If not set, the default prompt will be used. */
  queryRewritePromptOverride?: string;
  /** When set, the agent uses the knowledge_base tool instead of the legacy knowledge_base_rag tool. None means the agent is not opted in. */
  knowledgeBaseToolInfo?: KnowledgeBaseToolInfo;
  /** When true, knowledge base content keeps its markdown links, and retrieved chunks from URL-sourced documents are annotated with the canonical page URL so the agent can cite it. When false, markdown links are replaced by their text. */
  includeSourceUrls?: boolean;
}
/**
 * zurg schema for the RagConfigWorkflowOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragConfigWorkflowOverrideOutput: core.serialization.Schema<
  any,
  RagConfigWorkflowOverrideOutput
> = core.serialization.object({
  enabled: core.serialization.boolean().optional(),
  embeddingModel: core.serialization.property(
    'embedding_model',
    core.serialization.lazy(() => embeddingModelEnum).optional(),
  ),
  maxVectorDistance: core.serialization.property(
    'max_vector_distance',
    core.serialization.number().optional(),
  ),
  maxDocumentsLength: core.serialization.property(
    'max_documents_length',
    core.serialization.number().optional(),
  ),
  maxRetrievedRagChunksCount: core.serialization.property(
    'max_retrieved_rag_chunks_count',
    core.serialization.number().optional(),
  ),
  numCandidates: core.serialization.property(
    'num_candidates',
    core.serialization.number().optional(),
  ),
  queryRewritePromptOverride: core.serialization.property(
    'query_rewrite_prompt_override',
    core.serialization.string().optional(),
  ),
  knowledgeBaseToolInfo: core.serialization.property(
    'knowledge_base_tool_info',
    core.serialization.lazy(() => knowledgeBaseToolInfo).optional(),
  ),
  includeSourceUrls: core.serialization.property(
    'include_source_urls',
    core.serialization.boolean().optional(),
  ),
});
export const ragConfigWorkflowOverrideOutputResponse = ragConfigWorkflowOverrideOutput;
export const ragConfigWorkflowOverrideOutputRequest = ragConfigWorkflowOverrideOutput;
