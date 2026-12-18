import * as core from '../../core';
import {
  ConversationHistoryEvaluationCriteriaResultCommonModel,
  conversationHistoryEvaluationCriteriaResultCommonModel,
} from './ConversationHistoryEvaluationCriteriaResultCommonModel';
import {
  DataCollectionResultCommonModel,
  dataCollectionResultCommonModel,
} from './DataCollectionResultCommonModel';
import { EvaluationSuccessResult, evaluationSuccessResult } from './EvaluationSuccessResult';
import { ScopedAnalysisResult, scopedAnalysisResult } from './ScopedAnalysisResult';

export interface ConversationHistoryAnalysisCommonModel {
  evaluationCriteriaResults?: Record<
    string,
    ConversationHistoryEvaluationCriteriaResultCommonModel
  >;
  dataCollectionResults?: Record<string, DataCollectionResultCommonModel>;
  evaluationCriteriaResultsList?: ConversationHistoryEvaluationCriteriaResultCommonModel[];
  dataCollectionResultsList?: DataCollectionResultCommonModel[];
  callSuccessful: EvaluationSuccessResult;
  callSuccessScore?: number;
  transcriptSummary: string;
  callSummaryTitle?: string;
  scoped?: ScopedAnalysisResult[];
}
/**
 * zurg schema for the ConversationHistoryAnalysisCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryAnalysisCommonModel: core.serialization.Schema<
  any,
  ConversationHistoryAnalysisCommonModel
> = core.serialization.object({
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
  evaluationCriteriaResultsList: core.serialization.property(
    'evaluation_criteria_results_list',
    core.serialization
      .list(core.serialization.lazy(() => conversationHistoryEvaluationCriteriaResultCommonModel))
      .optional(),
  ),
  dataCollectionResultsList: core.serialization.property(
    'data_collection_results_list',
    core.serialization
      .list(core.serialization.lazy(() => dataCollectionResultCommonModel))
      .optional(),
  ),
  callSuccessful: core.serialization.property(
    'call_successful',
    core.serialization.lazy(() => evaluationSuccessResult),
  ),
  callSuccessScore: core.serialization.property(
    'call_success_score',
    core.serialization.number().optional(),
  ),
  transcriptSummary: core.serialization.property('transcript_summary', core.serialization.string()),
  callSummaryTitle: core.serialization.property(
    'call_summary_title',
    core.serialization.string().optional(),
  ),
  scoped: core.serialization.list(core.serialization.lazy(() => scopedAnalysisResult)).optional(),
});
export const conversationHistoryAnalysisCommonModelResponse =
  conversationHistoryAnalysisCommonModel;
export const conversationHistoryAnalysisCommonModelRequest = conversationHistoryAnalysisCommonModel;
