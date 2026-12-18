import * as core from '../../core';
import {
  BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus,
  batchSuccessResponseModelAnalysisItemAttachmentResultDataStatus,
} from './BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus';
import {
  AnalysisItemAttachmentResultData,
  analysisItemAttachmentResultData,
} from './AnalysisItemAttachmentResultData';

export interface BatchSuccessResponseModelAnalysisItemAttachmentResultData {
  status: 'success';
  data: AnalysisItemAttachmentResultData;
}
/**
 * zurg schema for the BatchSuccessResponseModelAnalysisItemAttachmentResultData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const batchSuccessResponseModelAnalysisItemAttachmentResultData: core.serialization.Schema<
  any,
  BatchSuccessResponseModelAnalysisItemAttachmentResultData
> = core.serialization.object({
  data: core.serialization.lazy(() => analysisItemAttachmentResultData),
}) as unknown as core.serialization.Schema<
  any,
  BatchSuccessResponseModelAnalysisItemAttachmentResultData
>;
export const batchSuccessResponseModelAnalysisItemAttachmentResultDataResponse =
  batchSuccessResponseModelAnalysisItemAttachmentResultData;
export const batchSuccessResponseModelAnalysisItemAttachmentResultDataRequest =
  batchSuccessResponseModelAnalysisItemAttachmentResultData;
