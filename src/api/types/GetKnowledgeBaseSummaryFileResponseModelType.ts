import * as core from '../../core';

export const GetKnowledgeBaseSummaryFileResponseModelType = {
  File: 'file',
} as const;

export type GetKnowledgeBaseSummaryFileResponseModelType =
  (typeof GetKnowledgeBaseSummaryFileResponseModelType)[keyof typeof GetKnowledgeBaseSummaryFileResponseModelType];

export const getKnowledgeBaseSummaryFileResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryFileResponseModelType
> = core.serialization.stringLiteral('file');
