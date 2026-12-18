import * as core from '../../../../../../core';
import {
  GetOrCreateRagIndexRequestModel,
  getOrCreateRagIndexRequestModel,
} from '../../../../../types/GetOrCreateRagIndexRequestModel';

export interface BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost {
  /** List of requested RAG indexes. Minimum 1, maximum 100 items. */
  items: GetOrCreateRagIndexRequestModel[];
}
/**
 * zurg schema for the BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost: core.serialization.Schema<
  any,
  BodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost
> = core.serialization.object({
  items: core.serialization.list(core.serialization.lazy(() => getOrCreateRagIndexRequestModel)),
});
export const bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostResponse =
  bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost;
export const bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostRequest =
  bodyComputeRagIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPost;
