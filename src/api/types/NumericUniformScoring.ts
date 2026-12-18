import * as core from '../../core';

export interface NumericUniformScoring {
  maxScore: number;
  instructions?: string;
}
/**
 * zurg schema for the NumericUniformScoring model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const numericUniformScoring: core.serialization.Schema<any, NumericUniformScoring> =
  core.serialization.object({
    maxScore: core.serialization.property('max_score', core.serialization.number()),
    instructions: core.serialization.string().optional(),
  });
export const numericUniformScoringResponse = numericUniformScoring;
export const numericUniformScoringRequest = numericUniformScoring;
