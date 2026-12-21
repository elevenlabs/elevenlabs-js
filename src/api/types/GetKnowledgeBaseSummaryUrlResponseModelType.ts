import * as core from '../../core';

export const GetKnowledgeBaseSummaryUrlResponseModelType = {
  Url: 'url',
} as const;

export type GetKnowledgeBaseSummaryUrlResponseModelType =
  (typeof GetKnowledgeBaseSummaryUrlResponseModelType)[keyof typeof GetKnowledgeBaseSummaryUrlResponseModelType];

export const getKnowledgeBaseSummaryUrlResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryUrlResponseModelType
> = core.serialization.stringLiteral('url');
