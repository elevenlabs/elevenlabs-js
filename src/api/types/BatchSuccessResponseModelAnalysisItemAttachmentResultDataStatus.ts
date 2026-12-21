import * as core from '../../core';

export const BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus = {
  Success: 'success',
} as const;

export type BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus =
  (typeof BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus)[keyof typeof BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus];

export const batchSuccessResponseModelAnalysisItemAttachmentResultDataStatus: core.serialization.Schema<
  any,
  BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus
> = core.serialization.stringLiteral('success');
