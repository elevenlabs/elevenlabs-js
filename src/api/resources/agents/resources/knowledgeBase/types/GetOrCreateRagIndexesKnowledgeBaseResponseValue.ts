import * as core from '../../../../../../core';
import {
  RagIndexBatchSuccessfulResponseModel as _RagIndexBatchSuccessfulResponseModel,
  ragIndexBatchSuccessfulResponseModel,
} from '../../../../../types/RagIndexBatchSuccessfulResponseModel';
import {
  BatchFailureResponseModel as _BatchFailureResponseModel,
  batchFailureResponseModel,
} from '../../../../../types/BatchFailureResponseModel';

export type GetOrCreateRagIndexesKnowledgeBaseResponseValue =
  | GetOrCreateRagIndexesKnowledgeBaseResponseValue.Success
  | GetOrCreateRagIndexesKnowledgeBaseResponseValue.Failure;

export namespace GetOrCreateRagIndexesKnowledgeBaseResponseValue {
  export interface Success extends _RagIndexBatchSuccessfulResponseModel {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel {
    status: 'failure';
  }
}

export const getOrCreateRagIndexesKnowledgeBaseResponseValue: core.serialization.Schema<
  any,
  GetOrCreateRagIndexesKnowledgeBaseResponseValue
> = core.serialization.union(core.serialization.discriminant('status', 'status'), {
  success: core.serialization.lazyObject(
    () =>
      ragIndexBatchSuccessfulResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  failure: core.serialization.lazyObject(
    () => batchFailureResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getOrCreateRagIndexesKnowledgeBaseResponseValueResponse =
  getOrCreateRagIndexesKnowledgeBaseResponseValue;
export const getOrCreateRagIndexesKnowledgeBaseResponseValueRequest =
  getOrCreateRagIndexesKnowledgeBaseResponseValue;
