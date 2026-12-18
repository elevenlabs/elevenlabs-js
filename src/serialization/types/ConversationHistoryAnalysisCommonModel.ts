import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryAnalysisCommonModelRequest,
  conversationHistoryAnalysisCommonModelResponse,
} from '../../api/types/ConversationHistoryAnalysisCommonModel';
import type { ConversationHistoryEvaluationCriteriaResultCommonModel } from './ConversationHistoryEvaluationCriteriaResultCommonModel';
import type { DataCollectionResultCommonModel } from './DataCollectionResultCommonModel';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';
import type { ScopedAnalysisResult } from './ScopedAnalysisResult';

export const ConversationHistoryAnalysisCommonModel: core.serialization.Schema<
  ConversationHistoryAnalysisCommonModel.Raw,
  ElevenLabs.ConversationHistoryAnalysisCommonModel
> = conversationHistoryAnalysisCommonModelResponse;

export declare namespace ConversationHistoryAnalysisCommonModel {
  export interface Raw {
    evaluation_criteria_results?: Record<
      string,
      ConversationHistoryEvaluationCriteriaResultCommonModel.Raw
    > | null;
    data_collection_results?: Record<string, DataCollectionResultCommonModel.Raw> | null;
    evaluation_criteria_results_list?:
      | ConversationHistoryEvaluationCriteriaResultCommonModel.Raw[]
      | null;
    data_collection_results_list?: DataCollectionResultCommonModel.Raw[] | null;
    call_successful: EvaluationSuccessResult.Raw;
    call_success_score?: number | null;
    transcript_summary: string;
    call_summary_title?: string | null;
    scoped?: ScopedAnalysisResult.Raw[] | null;
  }
}
