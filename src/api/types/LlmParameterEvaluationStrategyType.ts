import * as core from '../../core';

export const LlmParameterEvaluationStrategyType = {
  Llm: 'llm',
} as const;

export type LlmParameterEvaluationStrategyType =
  (typeof LlmParameterEvaluationStrategyType)[keyof typeof LlmParameterEvaluationStrategyType];

export const llmParameterEvaluationStrategyType: core.serialization.Schema<
  any,
  LlmParameterEvaluationStrategyType
> = core.serialization.stringLiteral('llm');
