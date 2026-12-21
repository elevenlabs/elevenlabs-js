import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { regexParameterEvaluationStrategyType } from '../../api/types/RegexParameterEvaluationStrategyType';

export const RegexParameterEvaluationStrategyType: core.serialization.Schema<
  RegexParameterEvaluationStrategyType.Raw,
  ElevenLabs.RegexParameterEvaluationStrategyType
> = regexParameterEvaluationStrategyType;

export declare namespace RegexParameterEvaluationStrategyType {
  export type Raw = 'regex';
}
