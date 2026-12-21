import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostRequest,
  getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost';

export const BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost: core.serialization.Schema<
  BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost
> =
  getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostResponse as unknown as core.serialization.Schema<
    BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost.Raw,
    ElevenLabs.agents.knowledgeBase.documents.BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost
  >;

export declare namespace BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost {
  export interface Raw {
    document_ids: string[];
  }
}
