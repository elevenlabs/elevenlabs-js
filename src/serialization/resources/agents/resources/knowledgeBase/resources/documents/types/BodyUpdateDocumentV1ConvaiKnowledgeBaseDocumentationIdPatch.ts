import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest,
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch';

export const BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch: core.serialization.Schema<
  BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch
> = bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse;

export declare namespace BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch {
  export interface Raw {
    name?: string | null;
    content?: string | null;
    enable_auto_sync?: boolean | null;
    auto_remove?: boolean | null;
    minimum_frequency_days?: number | null;
    tighten_only?: boolean | null;
  }
}
