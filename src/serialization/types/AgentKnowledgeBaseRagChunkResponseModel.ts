import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentKnowledgeBaseRagChunkResponseModelRequest,
  agentKnowledgeBaseRagChunkResponseModelResponse,
} from '../../api/types/AgentKnowledgeBaseRagChunkResponseModel';
import type { ContentFormat } from './ContentFormat';
import type { KnowledgeBaseDocumentType } from './KnowledgeBaseDocumentType';

export const AgentKnowledgeBaseRagChunkResponseModel: core.serialization.Schema<
  AgentKnowledgeBaseRagChunkResponseModel.Raw,
  ElevenLabs.AgentKnowledgeBaseRagChunkResponseModel
> = agentKnowledgeBaseRagChunkResponseModelResponse;

export declare namespace AgentKnowledgeBaseRagChunkResponseModel {
  export interface Raw {
    document_id: string;
    document_name: string;
    source_url: string | null;
    chunk_id: string;
    text: string;
    vector_distance: number | null;
    content_format: ContentFormat.Raw;
    document_type: KnowledgeBaseDocumentType.Raw;
  }
}
