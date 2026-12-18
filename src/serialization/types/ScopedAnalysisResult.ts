import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scopedAnalysisResultRequest,
  scopedAnalysisResultResponse,
} from '../../api/types/ScopedAnalysisResult';
import type { AnalysisScope } from './AnalysisScope';
import type { ConversationHistoryEvaluationCriteriaResultCommonModel } from './ConversationHistoryEvaluationCriteriaResultCommonModel';
import type { DataCollectionResultCommonModel } from './DataCollectionResultCommonModel';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';

export const ScopedAnalysisResult: core.serialization.Schema<
  ScopedAnalysisResult.Raw,
  ElevenLabs.ScopedAnalysisResult
> = scopedAnalysisResultResponse;

export declare namespace ScopedAnalysisResult {
  export interface Raw {
    scope: AnalysisScope.Raw;
    source_agent_id: string;
    source_branch_id?: string | null;
    evaluation_criteria_results?: Record<
      string,
      ConversationHistoryEvaluationCriteriaResultCommonModel.Raw
    > | null;
    data_collection_results?: Record<string, DataCollectionResultCommonModel.Raw> | null;
    successful: EvaluationSuccessResult.Raw;
    success_score?: number | null;
  }
}
