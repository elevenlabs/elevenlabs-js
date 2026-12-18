import * as core from '../../core';
import {
  RegexParameterEvaluationStrategyType,
  regexParameterEvaluationStrategyType,
} from './RegexParameterEvaluationStrategyType';

export interface RegexParameterEvaluationStrategy {
  type: 'regex';
  /** A regex pattern to match the agent's response against. */
  pattern: string;
}
/**
 * zurg schema for the RegexParameterEvaluationStrategy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const regexParameterEvaluationStrategy: core.serialization.Schema<
  any,
  RegexParameterEvaluationStrategy
> = core.serialization.object({
  pattern: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, RegexParameterEvaluationStrategy>;
export const regexParameterEvaluationStrategyResponse = regexParameterEvaluationStrategy;
export const regexParameterEvaluationStrategyRequest = regexParameterEvaluationStrategy;
