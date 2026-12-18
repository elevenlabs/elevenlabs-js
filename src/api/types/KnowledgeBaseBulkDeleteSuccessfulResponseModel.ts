import * as core from '../../core';
import {
  KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus,
  knowledgeBaseBulkDeleteSuccessfulResponseModelStatus,
} from './KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus';
import {
  KnowledgeBaseDeletedResponseModel,
  knowledgeBaseDeletedResponseModel,
} from './KnowledgeBaseDeletedResponseModel';

export interface KnowledgeBaseBulkDeleteSuccessfulResponseModel {
  status: 'success';
  data: KnowledgeBaseDeletedResponseModel;
}
/**
 * zurg schema for the KnowledgeBaseBulkDeleteSuccessfulResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseBulkDeleteSuccessfulResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseBulkDeleteSuccessfulResponseModel
> = core.serialization.object({
  data: core.serialization.lazy(() => knowledgeBaseDeletedResponseModel),
}) as unknown as core.serialization.Schema<any, KnowledgeBaseBulkDeleteSuccessfulResponseModel>;
export const knowledgeBaseBulkDeleteSuccessfulResponseModelResponse =
  knowledgeBaseBulkDeleteSuccessfulResponseModel;
export const knowledgeBaseBulkDeleteSuccessfulResponseModelRequest =
  knowledgeBaseBulkDeleteSuccessfulResponseModel;
