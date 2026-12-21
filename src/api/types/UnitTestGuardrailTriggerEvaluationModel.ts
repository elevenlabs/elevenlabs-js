import * as core from '../../core';
import {
  UnitTestGuardrailTriggerEvaluationModelType,
  unitTestGuardrailTriggerEvaluationModelType,
} from './UnitTestGuardrailTriggerEvaluationModelType';

export interface UnitTestGuardrailTriggerEvaluationModel {
  /** Match any guardrail triggered by the generated turn. */
  type?: UnitTestGuardrailTriggerEvaluationModelType;
}
/**
 * zurg schema for the UnitTestGuardrailTriggerEvaluationModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const unitTestGuardrailTriggerEvaluationModel: core.serialization.Schema<
  any,
  UnitTestGuardrailTriggerEvaluationModel
> = core.serialization.object({
  type: core.serialization.lazy(() => unitTestGuardrailTriggerEvaluationModelType).optional(),
});
export const unitTestGuardrailTriggerEvaluationModelResponse =
  unitTestGuardrailTriggerEvaluationModel;
export const unitTestGuardrailTriggerEvaluationModelRequest =
  unitTestGuardrailTriggerEvaluationModel;
