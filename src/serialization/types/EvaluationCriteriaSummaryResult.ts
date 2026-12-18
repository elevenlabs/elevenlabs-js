import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  evaluationCriteriaSummaryResultRequest,
  evaluationCriteriaSummaryResultResponse,
} from '../../api/types/EvaluationCriteriaSummaryResult';
import type { EvaluationSuccessResult } from './EvaluationSuccessResult';

export const EvaluationCriteriaSummaryResult: core.serialization.Schema<
  EvaluationCriteriaSummaryResult.Raw,
  ElevenLabs.EvaluationCriteriaSummaryResult
> = evaluationCriteriaSummaryResultResponse;

export declare namespace EvaluationCriteriaSummaryResult {
  export interface Raw {
    result: EvaluationSuccessResult.Raw;
    score?: number | null;
    max_score?: number | null;
  }
}
