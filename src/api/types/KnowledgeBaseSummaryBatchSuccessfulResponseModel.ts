import * as core from '../../core';
import {
  KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus,
  knowledgeBaseSummaryBatchSuccessfulResponseModelStatus,
} from './KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus';
import {
  KnowledgeBaseSummaryBatchSuccessfulResponseModelData,
  knowledgeBaseSummaryBatchSuccessfulResponseModelData,
} from './KnowledgeBaseSummaryBatchSuccessfulResponseModelData';

export interface KnowledgeBaseSummaryBatchSuccessfulResponseModel {
  status: 'success';
  data: KnowledgeBaseSummaryBatchSuccessfulResponseModelData;
}
/**
 * zurg schema for the KnowledgeBaseSummaryBatchSuccessfulResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseSummaryBatchSuccessfulResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseSummaryBatchSuccessfulResponseModel
> = core.serialization.object({
  data: core.serialization.lazy(() => knowledgeBaseSummaryBatchSuccessfulResponseModelData),
}) as unknown as core.serialization.Schema<any, KnowledgeBaseSummaryBatchSuccessfulResponseModel>;
export const knowledgeBaseSummaryBatchSuccessfulResponseModelResponse =
  knowledgeBaseSummaryBatchSuccessfulResponseModel;
export const knowledgeBaseSummaryBatchSuccessfulResponseModelRequest =
  knowledgeBaseSummaryBatchSuccessfulResponseModel;
