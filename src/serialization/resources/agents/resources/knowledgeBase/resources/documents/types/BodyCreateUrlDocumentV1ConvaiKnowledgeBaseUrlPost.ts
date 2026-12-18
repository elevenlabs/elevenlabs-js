import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest,
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost';

export const BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost: core.serialization.Schema<
  BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost
> = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse;

export declare namespace BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost {
  export interface Raw {
    url: string;
    name?: string | null;
    parent_folder_id?: string | null;
    enable_auto_sync?: boolean | null;
    auto_remove?: boolean | null;
    minimum_frequency_days?: number | null;
  }
}
