import * as core from '../../core';
import {
  MatchAnythingParameterEvaluationStrategyType,
  matchAnythingParameterEvaluationStrategyType,
} from './MatchAnythingParameterEvaluationStrategyType';

export interface MatchAnythingParameterEvaluationStrategy {
  type: 'anything';
}
/**
 * zurg schema for the MatchAnythingParameterEvaluationStrategy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const matchAnythingParameterEvaluationStrategy: core.serialization.Schema<
  any,
  MatchAnythingParameterEvaluationStrategy
> = core.serialization.object({}) as unknown as core.serialization.Schema<
  any,
  MatchAnythingParameterEvaluationStrategy
>;
export const matchAnythingParameterEvaluationStrategyResponse =
  matchAnythingParameterEvaluationStrategy;
export const matchAnythingParameterEvaluationStrategyRequest =
  matchAnythingParameterEvaluationStrategy;
