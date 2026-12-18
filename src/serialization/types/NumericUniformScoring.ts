import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  numericUniformScoringRequest,
  numericUniformScoringResponse,
} from '../../api/types/NumericUniformScoring';

export const NumericUniformScoring: core.serialization.Schema<
  NumericUniformScoring.Raw,
  ElevenLabs.NumericUniformScoring
> = numericUniformScoringResponse;

export declare namespace NumericUniformScoring {
  export interface Raw {
    max_score: number;
    instructions?: string | null;
  }
}
