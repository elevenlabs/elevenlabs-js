import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest,
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse,
} from '../../api/types/BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost';

export const BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost: core.serialization.Schema<
  BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost.Raw,
  ElevenLabs.BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost
> = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse;

export declare namespace BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost {
  export interface Raw {
    name?: string | null;
    url?: string | null;
    file?: string | null;
  }
}
