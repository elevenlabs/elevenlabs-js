import * as core from '../../core';

export const GetKnowledgeBaseTextResponseModelType = {
  Text: 'text',
} as const;

export type GetKnowledgeBaseTextResponseModelType =
  (typeof GetKnowledgeBaseTextResponseModelType)[keyof typeof GetKnowledgeBaseTextResponseModelType];

export const getKnowledgeBaseTextResponseModelType: core.serialization.Schema<
  any,
  GetKnowledgeBaseTextResponseModelType
> = core.serialization.stringLiteral('text');
