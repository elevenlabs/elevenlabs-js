import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseSummaryBatchSuccessfulResponseModelRequest,
  knowledgeBaseSummaryBatchSuccessfulResponseModelResponse,
} from '../../api/types/KnowledgeBaseSummaryBatchSuccessfulResponseModel';
import type { KnowledgeBaseSummaryBatchSuccessfulResponseModelData } from './KnowledgeBaseSummaryBatchSuccessfulResponseModelData';
import type { KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus } from './KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus';

export const KnowledgeBaseSummaryBatchSuccessfulResponseModel: core.serialization.Schema<
  KnowledgeBaseSummaryBatchSuccessfulResponseModel.Raw,
  ElevenLabs.KnowledgeBaseSummaryBatchSuccessfulResponseModel
> =
  knowledgeBaseSummaryBatchSuccessfulResponseModelResponse as unknown as core.serialization.Schema<
    KnowledgeBaseSummaryBatchSuccessfulResponseModel.Raw,
    ElevenLabs.KnowledgeBaseSummaryBatchSuccessfulResponseModel
  >;

export declare namespace KnowledgeBaseSummaryBatchSuccessfulResponseModel {
  export interface Raw {
    status: KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus.Raw;
    data: KnowledgeBaseSummaryBatchSuccessfulResponseModelData.Raw;
  }
}
