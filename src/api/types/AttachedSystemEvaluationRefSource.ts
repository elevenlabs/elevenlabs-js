import * as core from '../../core';

export const AttachedSystemEvaluationRefSource = {
  System: 'system',
} as const;

export type AttachedSystemEvaluationRefSource =
  (typeof AttachedSystemEvaluationRefSource)[keyof typeof AttachedSystemEvaluationRefSource];

export const attachedSystemEvaluationRefSource: core.serialization.Schema<
  any,
  AttachedSystemEvaluationRefSource
> = core.serialization.stringLiteral('system');
