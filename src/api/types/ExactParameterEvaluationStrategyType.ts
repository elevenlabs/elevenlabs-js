import * as core from '../../core';

export const ExactParameterEvaluationStrategyType = {
  Exact: 'exact',
} as const;

export type ExactParameterEvaluationStrategyType =
  (typeof ExactParameterEvaluationStrategyType)[keyof typeof ExactParameterEvaluationStrategyType];

export const exactParameterEvaluationStrategyType: core.serialization.Schema<
  any,
  ExactParameterEvaluationStrategyType
> = core.serialization.stringLiteral('exact');
