import * as core from '../../core';
import {
  UpdateAnalysisItemAttachmentsResponseModelResultsItem,
  updateAnalysisItemAttachmentsResponseModelResultsItem,
} from './UpdateAnalysisItemAttachmentsResponseModelResultsItem';

export interface UpdateAnalysisItemAttachmentsResponseModel {
  results: UpdateAnalysisItemAttachmentsResponseModelResultsItem[];
}
/**
 * zurg schema for the UpdateAnalysisItemAttachmentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAnalysisItemAttachmentsResponseModel: core.serialization.Schema<
  any,
  UpdateAnalysisItemAttachmentsResponseModel
> = core.serialization.object({
  results: core.serialization.list(
    core.serialization.lazy(() => updateAnalysisItemAttachmentsResponseModelResultsItem),
  ),
});
export const updateAnalysisItemAttachmentsResponseModelResponse =
  updateAnalysisItemAttachmentsResponseModel;
export const updateAnalysisItemAttachmentsResponseModelRequest =
  updateAnalysisItemAttachmentsResponseModel;
