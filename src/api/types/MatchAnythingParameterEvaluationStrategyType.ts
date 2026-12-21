import * as core from '../../core';

export const MatchAnythingParameterEvaluationStrategyType = {
  Anything: 'anything',
} as const;

export type MatchAnythingParameterEvaluationStrategyType =
  (typeof MatchAnythingParameterEvaluationStrategyType)[keyof typeof MatchAnythingParameterEvaluationStrategyType];

export const matchAnythingParameterEvaluationStrategyType: core.serialization.Schema<
  any,
  MatchAnythingParameterEvaluationStrategyType
> = core.serialization.stringLiteral('anything');
