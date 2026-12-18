import * as core from '../../core';

export const EvaluationResultFilter = {
  Success: 'success',
  Failure: 'failure',
  Unknown: 'unknown',
  Error: 'error',
} as const;

export type EvaluationResultFilter =
  (typeof EvaluationResultFilter)[keyof typeof EvaluationResultFilter];

export const evaluationResultFilter: core.serialization.Schema<any, EvaluationResultFilter> =
  core.serialization.enum_(['success', 'failure', 'unknown', 'error']);
