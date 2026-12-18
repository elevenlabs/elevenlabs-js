import * as core from '../../core';

export const EvaluationSuccessResult = {
  Success: 'success',
  Failure: 'failure',
  Unknown: 'unknown',
} as const;

export type EvaluationSuccessResult =
  (typeof EvaluationSuccessResult)[keyof typeof EvaluationSuccessResult];

export const evaluationSuccessResult: core.serialization.Schema<any, EvaluationSuccessResult> =
  core.serialization.enum_(['success', 'failure', 'unknown']);
