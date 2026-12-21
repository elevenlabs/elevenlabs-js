import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryEvaluationCriteriaResultCommonModelRequest,
  conversationHistoryEvaluationCriteriaResultCommonModelResponse,
} from '../../api/types/ConversationHistoryEvaluationCriteriaResultCommonModel';
import type { CriteriaScoringMode } from './CriteriaScoringMode';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';

export const ConversationHistoryEvaluationCriteriaResultCommonModel: core.serialization.Schema<
  ConversationHistoryEvaluationCriteriaResultCommonModel.Raw,
  ElevenLabs.ConversationHistoryEvaluationCriteriaResultCommonModel
> = conversationHistoryEvaluationCriteriaResultCommonModelResponse;

export declare namespace ConversationHistoryEvaluationCriteriaResultCommonModel {
  export interface Raw {
    criteria_id: string;
    name?: string | null;
    result: EvaluationSuccessResult.Raw;
    rationale: string;
    scoring_mode?: CriteriaScoringMode.Raw | null;
    score?: number | null;
    max_score?: number | null;
  }
}
