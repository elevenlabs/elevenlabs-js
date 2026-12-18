import * as core from '../../core';

export const CriteriaScoringMode = {
  Binary: 'binary',
  NumericUniform: 'numeric_uniform',
} as const;

export type CriteriaScoringMode = (typeof CriteriaScoringMode)[keyof typeof CriteriaScoringMode];

export const criteriaScoringMode: core.serialization.Schema<any, CriteriaScoringMode> =
  core.serialization.enum_(['binary', 'numeric_uniform']);
