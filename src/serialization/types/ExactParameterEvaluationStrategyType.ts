import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exactParameterEvaluationStrategyType } from '../../api/types/ExactParameterEvaluationStrategyType';

export const ExactParameterEvaluationStrategyType: core.serialization.Schema<
  ExactParameterEvaluationStrategyType.Raw,
  ElevenLabs.ExactParameterEvaluationStrategyType
> = exactParameterEvaluationStrategyType;

export declare namespace ExactParameterEvaluationStrategyType {
  export type Raw = 'exact';
}
