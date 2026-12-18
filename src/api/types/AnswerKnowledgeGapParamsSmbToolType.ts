import * as core from '../../core';

export const AnswerKnowledgeGapParamsSmbToolType = {
  AnswerKnowledgeGap: 'answer_knowledge_gap',
} as const;

export type AnswerKnowledgeGapParamsSmbToolType =
  (typeof AnswerKnowledgeGapParamsSmbToolType)[keyof typeof AnswerKnowledgeGapParamsSmbToolType];

export const answerKnowledgeGapParamsSmbToolType: core.serialization.Schema<
  any,
  AnswerKnowledgeGapParamsSmbToolType
> = core.serialization.stringLiteral('answer_knowledge_gap');
