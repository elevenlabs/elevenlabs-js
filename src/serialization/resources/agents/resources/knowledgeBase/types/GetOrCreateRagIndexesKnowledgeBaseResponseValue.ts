import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  getOrCreateRagIndexesKnowledgeBaseResponseValueRequest,
  getOrCreateRagIndexesKnowledgeBaseResponseValueResponse,
} from '../../../../../../api/resources/agents/resources/knowledgeBase/types/GetOrCreateRagIndexesKnowledgeBaseResponseValue';
import type { BatchFailureResponseModel as _BatchFailureResponseModel } from '../../../../../types/BatchFailureResponseModel';
import type { RagIndexBatchSuccessfulResponseModel as _RagIndexBatchSuccessfulResponseModel } from '../../../../../types/RagIndexBatchSuccessfulResponseModel';

export const GetOrCreateRagIndexesKnowledgeBaseResponseValue: core.serialization.Schema<
  GetOrCreateRagIndexesKnowledgeBaseResponseValue.Raw,
  ElevenLabs.agents.knowledgeBase.GetOrCreateRagIndexesKnowledgeBaseResponseValue
> = getOrCreateRagIndexesKnowledgeBaseResponseValueResponse;

export declare namespace GetOrCreateRagIndexesKnowledgeBaseResponseValue {
  export type Raw =
    | GetOrCreateRagIndexesKnowledgeBaseResponseValue.Success
    | GetOrCreateRagIndexesKnowledgeBaseResponseValue.Failure;

  export interface Success extends _RagIndexBatchSuccessfulResponseModel.Raw {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel.Raw {
    status: 'failure';
  }
}
