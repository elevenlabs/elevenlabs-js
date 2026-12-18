import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentKnowledgeBaseRagQueryRequestModelRequest,
  agentKnowledgeBaseRagQueryRequestModelResponse,
} from '../../api/types/AgentKnowledgeBaseRagQueryRequestModel';
import type { SearchStrategy } from './SearchStrategy';

export const AgentKnowledgeBaseRagQueryRequestModel: core.serialization.Schema<
  AgentKnowledgeBaseRagQueryRequestModel.Raw,
  ElevenLabs.AgentKnowledgeBaseRagQueryRequestModel
> = agentKnowledgeBaseRagQueryRequestModelResponse;

export declare namespace AgentKnowledgeBaseRagQueryRequestModel {
  export interface Raw {
    strategy?: SearchStrategy.Raw | null;
    query?: string | null;
    documents?: string[] | null;
    use_agent_defaults?: boolean | null;
    max_documents_length?: number | null;
    max_retrieved_rag_chunks_count?: number | null;
  }
}
