import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentKnowledgeBaseRagQueryResponseModelRequest,
  agentKnowledgeBaseRagQueryResponseModelResponse,
} from '../../api/types/AgentKnowledgeBaseRagQueryResponseModel';
import type { AgentKnowledgeBaseRagChunkResponseModel } from './AgentKnowledgeBaseRagChunkResponseModel';
import type { AgentKnowledgeBaseRagDocumentResponseModel } from './AgentKnowledgeBaseRagDocumentResponseModel';
import type { AgentKnowledgeBaseRagListingResponseModel } from './AgentKnowledgeBaseRagListingResponseModel';
import type { SearchStrategy } from './SearchStrategy';

export const AgentKnowledgeBaseRagQueryResponseModel: core.serialization.Schema<
  AgentKnowledgeBaseRagQueryResponseModel.Raw,
  ElevenLabs.AgentKnowledgeBaseRagQueryResponseModel
> = agentKnowledgeBaseRagQueryResponseModelResponse;

export declare namespace AgentKnowledgeBaseRagQueryResponseModel {
  export interface Raw {
    strategy: SearchStrategy.Raw;
    retrieval_query: string | null;
    chunks: AgentKnowledgeBaseRagChunkResponseModel.Raw[];
    document?: AgentKnowledgeBaseRagDocumentResponseModel.Raw | null;
    listing?: AgentKnowledgeBaseRagListingResponseModel.Raw | null;
  }
}
