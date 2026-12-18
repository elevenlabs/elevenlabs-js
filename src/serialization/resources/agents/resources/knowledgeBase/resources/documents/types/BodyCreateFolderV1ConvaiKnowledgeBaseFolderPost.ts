import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest,
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost';

export const BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost: core.serialization.Schema<
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost
> = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse;

export declare namespace BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost {
  export interface Raw {
    name: string;
    parent_folder_id?: string | null;
    enable_auto_sync?: boolean | null;
    auto_remove?: boolean | null;
    minimum_frequency_days?: number | null;
  }
}
