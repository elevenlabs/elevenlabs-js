import * as core from '../../core';

export const GetKnowledgeBaseUrlResponseModelType = {
  Url: 'url',
} as const;

export type GetKnowledgeBaseUrlResponseModelType =
  (typeof GetKnowledgeBaseUrlResponseModelType)[keyof typeof GetKnowledgeBaseUrlResponseModelType];

export const getKnowledgeBaseUrlResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseUrlResponseModelType
> = core.serialization.stringLiteral('url');
