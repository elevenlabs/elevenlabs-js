import * as core from '../../core';

export const KnowledgeBaseSortBy = {
  Name: 'name',
  CreatedAt: 'created_at',
  UpdatedAt: 'updated_at',
  Size: 'size',
} as const;

export type KnowledgeBaseSortBy = (typeof KnowledgeBaseSortBy)[keyof typeof KnowledgeBaseSortBy];

export const knowledgeBaseSortBy: core.serialization.Schema<any, KnowledgeBaseSortBy> =
  core.serialization.enum_(['name', 'created_at', 'updated_at', 'size']);
