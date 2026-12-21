import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userEvaluationAnalysisItemScoringRequest,
  userEvaluationAnalysisItemScoringResponse,
} from '../../api/types/UserEvaluationAnalysisItemScoring';
import type { BinaryScoring as _BinaryScoring } from './BinaryScoring';
import type { NumericUniformScoring as _NumericUniformScoring } from './NumericUniformScoring';

export const UserEvaluationAnalysisItemScoring: core.serialization.Schema<
  UserEvaluationAnalysisItemScoring.Raw,
  ElevenLabs.UserEvaluationAnalysisItemScoring
> = userEvaluationAnalysisItemScoringResponse;

export declare namespace UserEvaluationAnalysisItemScoring {
  export type Raw =
    | UserEvaluationAnalysisItemScoring.Binary
    | UserEvaluationAnalysisItemScoring.NumericUniform;

  export interface Binary extends _BinaryScoring.Raw {
    mode: 'binary';
  }
  export interface NumericUniform extends _NumericUniformScoring.Raw {
    mode: 'numeric_uniform';
  }
}
