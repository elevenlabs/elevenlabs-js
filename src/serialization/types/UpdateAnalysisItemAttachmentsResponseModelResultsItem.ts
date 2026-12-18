import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateAnalysisItemAttachmentsResponseModelResultsItemRequest,
  updateAnalysisItemAttachmentsResponseModelResultsItemResponse,
} from '../../api/types/UpdateAnalysisItemAttachmentsResponseModelResultsItem';
import type { BatchFailureResponseModel as _BatchFailureResponseModel } from './BatchFailureResponseModel';
import type { BatchSuccessResponseModelAnalysisItemAttachmentResultData as _BatchSuccessResponseModelAnalysisItemAttachmentResultData } from './BatchSuccessResponseModelAnalysisItemAttachmentResultData';

export const UpdateAnalysisItemAttachmentsResponseModelResultsItem: core.serialization.Schema<
  UpdateAnalysisItemAttachmentsResponseModelResultsItem.Raw,
  ElevenLabs.UpdateAnalysisItemAttachmentsResponseModelResultsItem
> = updateAnalysisItemAttachmentsResponseModelResultsItemResponse;

export declare namespace UpdateAnalysisItemAttachmentsResponseModelResultsItem {
  export type Raw =
    | UpdateAnalysisItemAttachmentsResponseModelResultsItem.Success
    | UpdateAnalysisItemAttachmentsResponseModelResultsItem.Failure;

  export interface Success extends _BatchSuccessResponseModelAnalysisItemAttachmentResultData.Raw {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel.Raw {
    status: 'failure';
  }
}
