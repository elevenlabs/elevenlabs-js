import * as core from '../../core';

export const IntervalPlacement = {
  Start: 'start',
  Random: 'random',
  Rotate: 'rotate',
} as const;

export type IntervalPlacement = (typeof IntervalPlacement)[keyof typeof IntervalPlacement];

export const intervalPlacement: core.serialization.Schema<any, IntervalPlacement> =
  core.serialization.enum_(['start', 'random', 'rotate']);
