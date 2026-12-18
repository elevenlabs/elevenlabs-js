import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { matchAnythingParameterEvaluationStrategyType } from '../../api/types/MatchAnythingParameterEvaluationStrategyType';

export const MatchAnythingParameterEvaluationStrategyType: core.serialization.Schema<
  MatchAnythingParameterEvaluationStrategyType.Raw,
  ElevenLabs.MatchAnythingParameterEvaluationStrategyType
> = matchAnythingParameterEvaluationStrategyType;

export declare namespace MatchAnythingParameterEvaluationStrategyType {
  export type Raw = 'anything';
}
