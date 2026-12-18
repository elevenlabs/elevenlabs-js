import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostRequest,
  bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostResponse,
} from '../../../../../../api/resources/agents/resources/knowledgeBase/types/BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost';
import type { GetOrCreateRagIndexRequestModel } from '../../../../../types/GetOrCreateRagIndexRequestModel';

export const BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost: core.serialization.Schema<
  BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost.Raw,
  ElevenLabs.agents.knowledgeBase.BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost
> = bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostResponse;

export declare namespace BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost {
  export interface Raw {
    items: GetOrCreateRagIndexRequestModel.Raw[];
  }
}
