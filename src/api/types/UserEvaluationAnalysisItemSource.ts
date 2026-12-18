import * as core from '../../core';

export const UserEvaluationAnalysisItemSource = {
  User: 'user',
} as const;

export type UserEvaluationAnalysisItemSource =
  (typeof UserEvaluationAnalysisItemSource)[keyof typeof UserEvaluationAnalysisItemSource];

export const userEvaluationAnalysisItemSource: core.serialization.Schema<
  any,
  UserEvaluationAnalysisItemSource
> = core.serialization.stringLiteral('user');
