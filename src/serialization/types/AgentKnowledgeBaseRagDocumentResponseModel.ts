import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentKnowledgeBaseRagDocumentResponseModelRequest,
  agentKnowledgeBaseRagDocumentResponseModelResponse,
} from '../../api/types/AgentKnowledgeBaseRagDocumentResponseModel';
import type { ContentFormat } from './ContentFormat';
import type { KnowledgeBaseDocumentType } from './KnowledgeBaseDocumentType';

export const AgentKnowledgeBaseRagDocumentResponseModel: core.serialization.Schema<
  AgentKnowledgeBaseRagDocumentResponseModel.Raw,
  ElevenLabs.AgentKnowledgeBaseRagDocumentResponseModel
> = agentKnowledgeBaseRagDocumentResponseModelResponse;

export declare namespace AgentKnowledgeBaseRagDocumentResponseModel {
  export interface Raw {
    document_id: string;
    document_name: string;
    source_url: string | null;
    content: string;
    truncated: boolean;
    content_format: ContentFormat.Raw;
    document_type: KnowledgeBaseDocumentType.Raw;
  }
}
