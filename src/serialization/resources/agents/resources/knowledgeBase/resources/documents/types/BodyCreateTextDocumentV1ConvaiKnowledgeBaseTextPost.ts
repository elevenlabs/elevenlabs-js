import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest,
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost';

export const BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost: core.serialization.Schema<
  BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost
> = bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse;

export declare namespace BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost {
  export interface Raw {
    text: string;
    name?: string | null;
    parent_folder_id?: string | null;
  }
}
