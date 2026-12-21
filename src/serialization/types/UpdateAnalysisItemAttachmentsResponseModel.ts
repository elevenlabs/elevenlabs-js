import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateAnalysisItemAttachmentsResponseModelRequest,
  updateAnalysisItemAttachmentsResponseModelResponse,
} from '../../api/types/UpdateAnalysisItemAttachmentsResponseModel';
import type { UpdateAnalysisItemAttachmentsResponseModelResultsItem } from './UpdateAnalysisItemAttachmentsResponseModelResultsItem';

export const UpdateAnalysisItemAttachmentsResponseModel: core.serialization.Schema<
  UpdateAnalysisItemAttachmentsResponseModel.Raw,
  ElevenLabs.UpdateAnalysisItemAttachmentsResponseModel
> = updateAnalysisItemAttachmentsResponseModelResponse;

export declare namespace UpdateAnalysisItemAttachmentsResponseModel {
  export interface Raw {
    results: UpdateAnalysisItemAttachmentsResponseModelResultsItem.Raw[];
  }
}
