import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { unitTestGuardrailTriggerEvaluationModelType } from '../../api/types/UnitTestGuardrailTriggerEvaluationModelType';

export const UnitTestGuardrailTriggerEvaluationModelType: core.serialization.Schema<
  UnitTestGuardrailTriggerEvaluationModelType.Raw,
  ElevenLabs.UnitTestGuardrailTriggerEvaluationModelType
> = unitTestGuardrailTriggerEvaluationModelType;

export declare namespace UnitTestGuardrailTriggerEvaluationModelType {
  export type Raw = 'any';
}
