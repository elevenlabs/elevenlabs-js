import * as core from '../../core';

export const KnowledgeSourceType = {
  File: 'file',
  Url: 'url',
} as const;

export type KnowledgeSourceType = (typeof KnowledgeSourceType)[keyof typeof KnowledgeSourceType];

export const knowledgeSourceType: core.serialization.Schema<any, KnowledgeSourceType> =
  core.serialization.enum_(['file', 'url']);
