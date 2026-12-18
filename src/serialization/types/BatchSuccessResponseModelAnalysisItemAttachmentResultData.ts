import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  batchSuccessResponseModelAnalysisItemAttachmentResultDataRequest,
  batchSuccessResponseModelAnalysisItemAttachmentResultDataResponse,
} from '../../api/types/BatchSuccessResponseModelAnalysisItemAttachmentResultData';
import type { AnalysisItemAttachmentResultData } from './AnalysisItemAttachmentResultData';
import type { BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus } from './BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus';

export const BatchSuccessResponseModelAnalysisItemAttachmentResultData: core.serialization.Schema<
  BatchSuccessResponseModelAnalysisItemAttachmentResultData.Raw,
  ElevenLabs.BatchSuccessResponseModelAnalysisItemAttachmentResultData
> =
  batchSuccessResponseModelAnalysisItemAttachmentResultDataResponse as unknown as core.serialization.Schema<
    BatchSuccessResponseModelAnalysisItemAttachmentResultData.Raw,
    ElevenLabs.BatchSuccessResponseModelAnalysisItemAttachmentResultData
  >;

export declare namespace BatchSuccessResponseModelAnalysisItemAttachmentResultData {
  export interface Raw {
    status: BatchSuccessResponseModelAnalysisItemAttachmentResultDataStatus.Raw;
    data: AnalysisItemAttachmentResultData.Raw;
  }
}
