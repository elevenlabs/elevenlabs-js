import * as core from '../../core';
import { BinaryScoring as _BinaryScoring, binaryScoring } from './BinaryScoring';
import {
  NumericUniformScoring as _NumericUniformScoring,
  numericUniformScoring,
} from './NumericUniformScoring';

/**
 * How this criterion is scored (binary or numeric_uniform).
 */
export type UserEvaluationAnalysisItemScoring =
  | UserEvaluationAnalysisItemScoring.Binary
  | UserEvaluationAnalysisItemScoring.NumericUniform;

export namespace UserEvaluationAnalysisItemScoring {
  export interface Binary extends _BinaryScoring {
    mode: 'binary';
  }
  export interface NumericUniform extends _NumericUniformScoring {
    mode: 'numeric_uniform';
  }
}

export const userEvaluationAnalysisItemScoring: core.serialization.Schema<
  any,
  UserEvaluationAnalysisItemScoring
> = core.serialization.union(core.serialization.discriminant('mode', 'mode'), {
  binary: core.serialization.lazyObject(
    () => binaryScoring as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  numeric_uniform: core.serialization.lazyObject(
    () => numericUniformScoring as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const userEvaluationAnalysisItemScoringResponse = userEvaluationAnalysisItemScoring;
export const userEvaluationAnalysisItemScoringRequest = userEvaluationAnalysisItemScoring;
