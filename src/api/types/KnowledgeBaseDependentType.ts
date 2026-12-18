import * as core from '../../core';

export const KnowledgeBaseDependentType = {
  Direct: 'direct',
  Transitive: 'transitive',
  All: 'all',
} as const;

export type KnowledgeBaseDependentType =
  (typeof KnowledgeBaseDependentType)[keyof typeof KnowledgeBaseDependentType];

export const knowledgeBaseDependentType: core.serialization.Schema<
  any,
  KnowledgeBaseDependentType
> = core.serialization.enum_(['direct', 'transitive', 'all']);
