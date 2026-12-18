import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostRequest,
  bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost';

export const BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost: core.serialization.Schema<
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost
> = bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostResponse;

export declare namespace BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost {
  export interface Raw {
    document_ids: string[];
    move_to?: string | null;
  }
}
