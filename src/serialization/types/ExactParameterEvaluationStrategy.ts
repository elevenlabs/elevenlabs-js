import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exactParameterEvaluationStrategyRequest,
  exactParameterEvaluationStrategyResponse,
} from '../../api/types/ExactParameterEvaluationStrategy';
import type { ExactParameterEvaluationStrategyType } from './ExactParameterEvaluationStrategyType';

export const ExactParameterEvaluationStrategy: core.serialization.Schema<
  ExactParameterEvaluationStrategy.Raw,
  ElevenLabs.ExactParameterEvaluationStrategy
> = exactParameterEvaluationStrategyResponse as unknown as core.serialization.Schema<
  ExactParameterEvaluationStrategy.Raw,
  ElevenLabs.ExactParameterEvaluationStrategy
>;

export declare namespace ExactParameterEvaluationStrategy {
  export interface Raw {
    type: ExactParameterEvaluationStrategyType.Raw;
    expected_value: string;
  }
}
