import * as core from '../../core';

export const ListKnowledgeGapsParamsSmbToolType = {
  ListKnowledgeGaps: 'list_knowledge_gaps',
} as const;

export type ListKnowledgeGapsParamsSmbToolType =
  (typeof ListKnowledgeGapsParamsSmbToolType)[keyof typeof ListKnowledgeGapsParamsSmbToolType];

export const listKnowledgeGapsParamsSmbToolType: core.serialization.Schema<
  any,
  ListKnowledgeGapsParamsSmbToolType
> = core.serialization.stringLiteral('list_knowledge_gaps');
