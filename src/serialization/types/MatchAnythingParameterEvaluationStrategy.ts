import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  matchAnythingParameterEvaluationStrategyRequest,
  matchAnythingParameterEvaluationStrategyResponse,
} from '../../api/types/MatchAnythingParameterEvaluationStrategy';
import type { MatchAnythingParameterEvaluationStrategyType } from './MatchAnythingParameterEvaluationStrategyType';

export const MatchAnythingParameterEvaluationStrategy: core.serialization.Schema<
  MatchAnythingParameterEvaluationStrategy.Raw,
  ElevenLabs.MatchAnythingParameterEvaluationStrategy
> = matchAnythingParameterEvaluationStrategyResponse as unknown as core.serialization.Schema<
  MatchAnythingParameterEvaluationStrategy.Raw,
  ElevenLabs.MatchAnythingParameterEvaluationStrategy
>;

export declare namespace MatchAnythingParameterEvaluationStrategy {
  export interface Raw {
    type: MatchAnythingParameterEvaluationStrategyType.Raw;
  }
}
