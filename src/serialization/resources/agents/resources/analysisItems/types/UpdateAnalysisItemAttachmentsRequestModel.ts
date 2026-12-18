import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateAnalysisItemAttachmentsRequestModelRequest,
  updateAnalysisItemAttachmentsRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/analysisItems/types/UpdateAnalysisItemAttachmentsRequestModel';
import type { AnalysisItemAttachmentDestination } from '../../../../../types/AnalysisItemAttachmentDestination';
import type { AnalysisItemSource } from '../../../../../types/AnalysisItemSource';

export const UpdateAnalysisItemAttachmentsRequestModel: core.serialization.Schema<
  UpdateAnalysisItemAttachmentsRequestModel.Raw,
  ElevenLabs.agents.analysisItems.UpdateAnalysisItemAttachmentsRequestModel
> = updateAnalysisItemAttachmentsRequestModelResponse;

export declare namespace UpdateAnalysisItemAttachmentsRequestModel {
  export interface Raw {
    source: AnalysisItemSource.Raw;
    attach?: AnalysisItemAttachmentDestination.Raw[] | null;
    detach?: AnalysisItemAttachmentDestination.Raw[] | null;
  }
}
