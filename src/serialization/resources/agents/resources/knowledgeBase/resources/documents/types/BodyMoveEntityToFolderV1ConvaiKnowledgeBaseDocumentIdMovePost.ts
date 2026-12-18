import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostRequest,
  bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost';

export const BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost: core.serialization.Schema<
  BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost
> = bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostResponse;

export declare namespace BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost {
  export interface Raw {
    move_to?: string | null;
  }
}
