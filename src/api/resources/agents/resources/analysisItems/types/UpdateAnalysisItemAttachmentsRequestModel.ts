import * as core from '../../../../../../core';
import { AnalysisItemSource, analysisItemSource } from '../../../../../types/AnalysisItemSource';
import {
  AnalysisItemAttachmentDestination,
  analysisItemAttachmentDestination,
} from '../../../../../types/AnalysisItemAttachmentDestination';

export interface UpdateAnalysisItemAttachmentsRequestModel {
  source: AnalysisItemSource;
  attach?: AnalysisItemAttachmentDestination[];
  detach?: AnalysisItemAttachmentDestination[];
}
/**
 * zurg schema for the UpdateAnalysisItemAttachmentsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateAnalysisItemAttachmentsRequestModel: core.serialization.Schema<
  any,
  UpdateAnalysisItemAttachmentsRequestModel
> = core.serialization.object({
  source: core.serialization.lazy(() => analysisItemSource),
  attach: core.serialization
    .list(core.serialization.lazy(() => analysisItemAttachmentDestination))
    .optional(),
  detach: core.serialization
    .list(core.serialization.lazy(() => analysisItemAttachmentDestination))
    .optional(),
});
export const updateAnalysisItemAttachmentsRequestModelResponse =
  updateAnalysisItemAttachmentsRequestModel;
export const updateAnalysisItemAttachmentsRequestModelRequest =
  updateAnalysisItemAttachmentsRequestModel;
