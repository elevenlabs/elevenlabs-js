import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  unitTestGuardrailTriggerEvaluationModelRequest,
  unitTestGuardrailTriggerEvaluationModelResponse,
} from '../../api/types/UnitTestGuardrailTriggerEvaluationModel';
import type { UnitTestGuardrailTriggerEvaluationModelType } from './UnitTestGuardrailTriggerEvaluationModelType';

export const UnitTestGuardrailTriggerEvaluationModel: core.serialization.Schema<
  UnitTestGuardrailTriggerEvaluationModel.Raw,
  ElevenLabs.UnitTestGuardrailTriggerEvaluationModel
> = unitTestGuardrailTriggerEvaluationModelResponse;

export declare namespace UnitTestGuardrailTriggerEvaluationModel {
  export interface Raw {
    type?: UnitTestGuardrailTriggerEvaluationModelType.Raw | null;
  }
}
