import * as core from '../../core';
import {
  BatchSuccessResponseModelAnalysisItemAttachmentResultData as _BatchSuccessResponseModelAnalysisItemAttachmentResultData,
  batchSuccessResponseModelAnalysisItemAttachmentResultData,
} from './BatchSuccessResponseModelAnalysisItemAttachmentResultData';
import {
  BatchFailureResponseModel as _BatchFailureResponseModel,
  batchFailureResponseModel,
} from './BatchFailureResponseModel';

export type UpdateAnalysisItemAttachmentsResponseModelResultsItem =
  | UpdateAnalysisItemAttachmentsResponseModelResultsItem.Success
  | UpdateAnalysisItemAttachmentsResponseModelResultsItem.Failure;

export namespace UpdateAnalysisItemAttachmentsResponseModelResultsItem {
  export interface Success extends _BatchSuccessResponseModelAnalysisItemAttachmentResultData {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel {
    status: 'failure';
  }
}

export const updateAnalysisItemAttachmentsResponseModelResultsItem: core.serialization.Schema<
  any,
  UpdateAnalysisItemAttachmentsResponseModelResultsItem
> = core.serialization.union(core.serialization.discriminant('status', 'status'), {
  success: core.serialization.lazyObject(
    () =>
      batchSuccessResponseModelAnalysisItemAttachmentResultData as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  failure: core.serialization.lazyObject(
    () => batchFailureResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const updateAnalysisItemAttachmentsResponseModelResultsItemResponse =
  updateAnalysisItemAttachmentsResponseModelResultsItem;
export const updateAnalysisItemAttachmentsResponseModelResultsItemRequest =
  updateAnalysisItemAttachmentsResponseModelResultsItem;
