import * as core from '../../core';

export const GetKnowledgeBaseSummaryTextResponseModelType = {
  Text: 'text',
} as const;

export type GetKnowledgeBaseSummaryTextResponseModelType =
  (typeof GetKnowledgeBaseSummaryTextResponseModelType)[keyof typeof GetKnowledgeBaseSummaryTextResponseModelType];

export const getKnowledgeBaseSummaryTextResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryTextResponseModelType
> = core.serialization.stringLiteral('text');
