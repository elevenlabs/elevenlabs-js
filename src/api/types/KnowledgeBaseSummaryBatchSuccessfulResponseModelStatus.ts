import * as core from '../../core';

export const KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus = {
  Success: 'success',
} as const;

export type KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus =
  (typeof KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus)[keyof typeof KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus];

export const knowledgeBaseSummaryBatchSuccessfulResponseModelStatus: core.serialization.Schema<
  any,
  KnowledgeBaseSummaryBatchSuccessfulResponseModelStatus
> = core.serialization.stringLiteral('success');
