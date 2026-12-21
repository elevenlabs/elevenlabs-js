import * as core from '../../core';

export const UnitTestGuardrailTriggerEvaluationModelType = {
  Any: 'any',
} as const;

export type UnitTestGuardrailTriggerEvaluationModelType =
  (typeof UnitTestGuardrailTriggerEvaluationModelType)[keyof typeof UnitTestGuardrailTriggerEvaluationModelType];

export const unitTestGuardrailTriggerEvaluationModelType: core.serialization.Schema<
  any,
  UnitTestGuardrailTriggerEvaluationModelType
> = core.serialization.stringLiteral('any');
