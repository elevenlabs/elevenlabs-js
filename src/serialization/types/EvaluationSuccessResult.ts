import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { evaluationSuccessResult } from '../../api/types/EvaluationSuccessResult';

export const EvaluationSuccessResult: core.serialization.Schema<
  EvaluationSuccessResult.Raw,
  ElevenLabs.EvaluationSuccessResult
> = evaluationSuccessResult;

export declare namespace EvaluationSuccessResult {
  export type Raw = 'success' | 'failure' | 'unknown';
}
