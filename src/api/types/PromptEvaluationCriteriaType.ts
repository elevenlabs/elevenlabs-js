import * as core from '../../core';

export const PromptEvaluationCriteriaType = {
  Prompt: 'prompt',
} as const;

export type PromptEvaluationCriteriaType =
  (typeof PromptEvaluationCriteriaType)[keyof typeof PromptEvaluationCriteriaType];

export const promptEvaluationCriteriaType: core.serialization.Schema<
  any,
  PromptEvaluationCriteriaType
> = core.serialization.stringLiteral('prompt');
