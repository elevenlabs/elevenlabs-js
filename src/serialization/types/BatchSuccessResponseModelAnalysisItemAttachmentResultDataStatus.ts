import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { batchSuccessResponseModelAnalysisItemAttachmentResultDataStatus } from '../../api/types/BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus';

export const BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus: core.serialization.Schema<
  BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus.Raw,
  ElevenLabs.BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus
> = batchSuccessResponseModelAnalysisItemAttachmentResultDataStatus;

export declare namespace BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus {
  export type Raw = 'success';
}
