import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest,
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost';

export const BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost: core.serialization.Schema<
  BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost
> = bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse;

export declare namespace BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost {
  export interface Raw {
    file: core.file.Uploadable;
    name?: string | null;
    parent_folder_id?: string | null;
  }
}
