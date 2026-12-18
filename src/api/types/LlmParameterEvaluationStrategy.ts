import * as core from '../../core';
import {
  LlmParameterEvaluationStrategyType,
  llmParameterEvaluationStrategyType,
} from './LlmParameterEvaluationStrategyType';

export interface LlmParameterEvaluationStrategy {
  type: 'llm';
  /** A description of the evaluation strategy to use for the test. */
  description: string;
}
/**
 * zurg schema for the LlmParameterEvaluationStrategy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmParameterEvaluationStrategy: core.serialization.Schema<
  any,
  LlmParameterEvaluationStrategy
> = core.serialization.object({
  description: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, LlmParameterEvaluationStrategy>;
export const llmParameterEvaluationStrategyResponse = llmParameterEvaluationStrategy;
export const llmParameterEvaluationStrategyRequest = llmParameterEvaluationStrategy;
