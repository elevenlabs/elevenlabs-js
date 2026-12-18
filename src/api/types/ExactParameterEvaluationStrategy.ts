import * as core from '../../core';
import {
  ExactParameterEvaluationStrategyType,
  exactParameterEvaluationStrategyType,
} from './ExactParameterEvaluationStrategyType';

export interface ExactParameterEvaluationStrategy {
  type: 'exact';
  /** The exact string value that the parameter must match. */
  expectedValue: string;
}
/**
 * zurg schema for the ExactParameterEvaluationStrategy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exactParameterEvaluationStrategy: core.serialization.Schema<
  any,
  ExactParameterEvaluationStrategy
> = core.serialization.object({
  expectedValue: core.serialization.property('expected_value', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, ExactParameterEvaluationStrategy>;
export const exactParameterEvaluationStrategyResponse = exactParameterEvaluationStrategy;
export const exactParameterEvaluationStrategyRequest = exactParameterEvaluationStrategy;
