import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { evaluationResultFilter } from '../../api/types/EvaluationResultFilter';

export const EvaluationResultFilter: core.serialization.Schema<
  EvaluationResultFilter.Raw,
  ElevenLabs.EvaluationResultFilter
> = evaluationResultFilter;

export declare namespace EvaluationResultFilter {
  export type Raw = 'success' | 'failure' | 'unknown' | 'error';
}
