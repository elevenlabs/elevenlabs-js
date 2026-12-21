import * as core from '../../core';
import { SearchStrategy, searchStrategy } from './SearchStrategy';

export interface AgentKnowledgeBaseRagQueryRequestModel {
  strategy?: SearchStrategy;
  /** Query to search the knowledge base for. Required for the semantic and keyword strategies. */
  query?: string;
  /** IDs or names of knowledge base documents or folders. Semantic and keyword search only search these entries; cat reads the single document given; ls lists the single folder given, or the top level of the knowledge base when omitted. */
  documents?: string[];
  /** When true (the default), retrieval uses the agent's own RAG settings, reproducing exactly what the agent would retrieve. Set to false to retrieve with neutral default RAG settings instead (the agent's embedding model is always kept, since it determines which vector index exists). Useful for auditing the knowledge base independently of how a particular agent is tuned. */
  useAgentDefaults?: boolean;
  /** Optional maximum total character length of document chunks returned. Overrides the selected RAG settings for this query only. */
  maxDocumentsLength?: number;
  /** Optional maximum number of document chunks retrieved. Overrides the selected RAG settings for this query only. */
  maxRetrievedRagChunksCount?: number;
}
/**
 * zurg schema for the AgentKnowledgeBaseRagQueryRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentKnowledgeBaseRagQueryRequestModel: core.serialization.Schema<
  any,
  AgentKnowledgeBaseRagQueryRequestModel
> = core.serialization.object({
  strategy: core.serialization.lazy(() => searchStrategy).optional(),
  query: core.serialization.string().optional(),
  documents: core.serialization.list(core.serialization.string()).optional(),
  useAgentDefaults: core.serialization.property(
    'use_agent_defaults',
    core.serialization.boolean().optional(),
  ),
  maxDocumentsLength: core.serialization.property(
    'max_documents_length',
    core.serialization.number().optional(),
  ),
  maxRetrievedRagChunksCount: core.serialization.property(
    'max_retrieved_rag_chunks_count',
    core.serialization.number().optional(),
  ),
});
export const agentKnowledgeBaseRagQueryRequestModelResponse =
  agentKnowledgeBaseRagQueryRequestModel;
export const agentKnowledgeBaseRagQueryRequestModelRequest = agentKnowledgeBaseRagQueryRequestModel;
