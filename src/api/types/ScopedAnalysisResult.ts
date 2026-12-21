import * as core from '../../core';
import { AnalysisScope, analysisScope } from './AnalysisScope';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';
import {
  ConversationHistoryEvaluationCriteriaResultCommonModel,
  conversationHistoryEvaluationCriteriaResultCommonModel,
} from './ConversationHistoryEvaluationCriteriaResultCommonModel';
import {
  DataCollectionResultCommonModel,
  dataCollectionResultCommonModel,
} from './DataCollectionResultCommonModel';

export interface ScopedAnalysisResult {
  scope: AnalysisScope;
  sourceAgentId: string;
  /** Branch of the agent for this scoped block; disambiguates repeated agent_id. */
  sourceBranchId?: string;
  evaluationCriteriaResults?: Record<
    string,
    ConversationHistoryEvaluationCriteriaResultCommonModel
  >;
  dataCollectionResults?: Record<string, DataCollectionResultCommonModel>;
  successful: EvaluationSuccessResult;
  successScore?: number;
}
/**
 * zurg schema for the ScopedAnalysisResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scopedAnalysisResult: core.serialization.Schema<any, ScopedAnalysisResult> =
  core.serialization.object({
    scope: core.serialization.lazy(() => analysisScope),
    sourceAgentId: core.serialization.property('source_agent_id', core.serialization.string()),
    sourceBranchId: core.serialization.property(
      'source_branch_id',
      core.serialization.string().optional(),
    ),
    evaluationCriteriaResults: core.serialization.property(
      'evaluation_criteria_results',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => conversationHistoryEvaluationCriteriaResultCommonModel),
        )
        .optional(),
    ),
    dataCollectionResults: core.serialization.property(
      'data_collection_results',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => dataCollectionResultCommonModel),
        )
        .optional(),
    ),
    successful: core.serialization.lazy(() => evaluationSuccessResult),
    successScore: core.serialization.property(
      'success_score',
      core.serialization.number().optional(),
    ),
  });
export const scopedAnalysisResultResponse = scopedAnalysisResult;
export const scopedAnalysisResultRequest = scopedAnalysisResult;
