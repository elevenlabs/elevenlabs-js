import * as core from '../../core';

export const RegexParameterEvaluationStrategyType = {
  Regex: 'regex',
} as const;

export type RegexParameterEvaluationStrategyType =
  (typeof RegexParameterEvaluationStrategyType)[keyof typeof RegexParameterEvaluationStrategyType];

export const regexParameterEvaluationStrategyType: core.serialization.Schema<
  any,
  RegexParameterEvaluationStrategyType
> = core.serialization.stringLiteral('regex');
