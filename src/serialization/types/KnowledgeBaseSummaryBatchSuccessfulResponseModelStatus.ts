import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseSummaryBatchSuccessfulResponseModelStatus } from '../../api/types/KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus';

export const KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus: core.serialization.Schema<
  KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus.Raw,
  ElevenLabs.KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus
> = knowledgeBaseSummaryBatchSuccessfulResponseModelStatus;

export declare namespace KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus {
  export type Raw = 'success';
}
