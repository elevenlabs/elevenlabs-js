import * as core from '../../core';

export const AttachedUserEvaluationRefSource = {
  User: 'user',
} as const;

export type AttachedUserEvaluationRefSource =
  (typeof AttachedUserEvaluationRefSource)[keyof typeof AttachedUserEvaluationRefSource];

export const attachedUserEvaluationRefSource: core.serialization.Schema<
  any,
  AttachedUserEvaluationRefSource
> = core.serialization.stringLiteral('user');
