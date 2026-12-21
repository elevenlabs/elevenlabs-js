import * as core from '../../core';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';
import { CriteriaScoringMode, criteriaScoringMode } from './CriteriaScoringMode';

export interface ConversationHistoryEvaluationCriteriaResultCommonModel {
  criteriaId: string;
  name?: string;
  result: EvaluationSuccessResult;
  rationale: string;
  scoringMode?: CriteriaScoringMode;
  score?: number;
  maxScore?: number;
}
/**
 * zurg schema for the ConversationHistoryEvaluationCriteriaResultCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryEvaluationCriteriaResultCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryEvaluationCriteriaResultCommonModel
> = core.serialization.object({
  criteriaId: core.serialization.property('criteria_id', core.serialization.string()),
  name: core.serialization.string().optional(),
  result: core.serialization.lazy(() => evaluationSuccessResult),
  rationale: core.serialization.string(),
  scoringMode: core.serialization.property(
    'scoring_mode',
    core.serialization.lazy(() => criteriaScoringMode).optional(),
  ),
  score: core.serialization.number().optional(),
  maxScore: core.serialization.property('max_score', core.serialization.number().optional()),
});
export const conversationHistoryEvaluationCriteriaResultCommonModelResponse =
  conversationHistoryEvaluationCriteriaResultCommonModel;
export const conversationHistoryEvaluationCriteriaResultCommonModelRequest =
  conversationHistoryEvaluationCriteriaResultCommonModel;
