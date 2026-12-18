import * as core from '../../core';

export const GetKnowledgeBaseFileResponseModelType = {
  File: 'file',
} as const;

export type GetKnowledgeBaseFileResponseModelType =
  (typeof GetKnowledgeBaseFileResponseModelType)[keyof typeof GetKnowledgeBaseFileResponseModelType];

export const getKnowledgeBaseFileResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseFileResponseModelType
> = core.serialization.stringLiteral('file');
