import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchRequest,
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/document/types/BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch';

export const BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch: core.serialization.Schema<
  BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch.Raw,
  ElevenLabs.agents.knowledgeBase.document.BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch
> = bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchResponse;

export declare namespace BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch {
  export interface Raw {
    file: core.file.Uploadable;
  }
}
