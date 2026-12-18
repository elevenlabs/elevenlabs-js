import * as core from '../../core';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';

export interface EvaluationCriteriaSummaryResult {
  result: EvaluationSuccessResult;
  score?: number;
  maxScore?: number;
}
/**
 * zurg schema for the EvaluationCriteriaSummaryResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const evaluationCriteriaSummaryResult: core.serialization.Schema<
  any,
  EvaluationCriteriaSummaryResult
> = core.serialization.object({
  result: core.serialization.lazy(() => evaluationSuccessResult),
  score: core.serialization.number().optional(),
  maxScore: core.serialization.property('max_score', core.serialization.number().optional()),
});
export const evaluationCriteriaSummaryResultResponse = evaluationCriteriaSummaryResult;
export const evaluationCriteriaSummaryResultRequest = evaluationCriteriaSummaryResult;
