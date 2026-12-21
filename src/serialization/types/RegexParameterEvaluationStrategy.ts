import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  regexParameterEvaluationStrategyRequest,
  regexParameterEvaluationStrategyResponse,
} from '../../api/types/RegexParameterEvaluationStrategy';
import type { RegexParameterEvaluationStrategyType } from './RegexParameterEvaluationStrategyType';

export const RegexParameterEvaluationStrategy: core.serialization.Schema<
  RegexParameterEvaluationStrategy.Raw,
  ElevenLabs.RegexParameterEvaluationStrategy
> = regexParameterEvaluationStrategyResponse as unknown as core.serialization.Schema<
  RegexParameterEvaluationStrategy.Raw,
  ElevenLabs.RegexParameterEvaluationStrategy
>;

export declare namespace RegexParameterEvaluationStrategy {
  export interface Raw {
    type: RegexParameterEvaluationStrategyType.Raw;
    pattern: string;
  }
}
