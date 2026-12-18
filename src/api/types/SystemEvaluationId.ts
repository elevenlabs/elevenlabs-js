import * as core from '../../core';

export const SystemEvaluationId = {
  SystemEvalCriteriaSentiment: '__system_eval_criteria_sentiment',
  SystemEvalCriteriaFrustration: '__system_eval_criteria_frustration',
} as const;

export type SystemEvaluationId = (typeof SystemEvaluationId)[keyof typeof SystemEvaluationId];

export const systemEvaluationId: core.serialization.Schema<any, SystemEvaluationId> =
  core.serialization.enum_([
    '__system_eval_criteria_sentiment',
    '__system_eval_criteria_frustration',
  ]);
