import * as core from '../../core';
import {
  RagIndexBatchSuccessfulResponseModelStatus,
  ragIndexBatchSuccessfulResponseModelStatus,
} from './RagIndexBatchSuccessfulResponseModelStatus';
import {
  RagDocumentIndexResponseModel,
  ragDocumentIndexResponseModel,
} from './RagDocumentIndexResponseModel';

export interface RagIndexBatchSuccessfulResponseModel {
  status: 'success';
  data: RagDocumentIndexResponseModel;
}
/**
 * zurg schema for the RagIndexBatchSuccessfulResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ragIndexBatchSuccessfulResponseModel: core.serialization.Schema<
  any,
  RagIndexBatchSuccessfulResponseModel
> = core.serialization.object({
  data: core.serialization.lazy(() => ragDocumentIndexResponseModel),
}) as unknown as core.serialization.Schema<any, RagIndexBatchSuccessfulResponseModel>;
export const ragIndexBatchSuccessfulResponseModelResponse = ragIndexBatchSuccessfulResponseModel;
export const ragIndexBatchSuccessfulResponseModelRequest = ragIndexBatchSuccessfulResponseModel;
