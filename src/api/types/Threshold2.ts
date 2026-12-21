import * as core from '../../core';

export const Threshold2 = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type Threshold2 = (typeof Threshold2)[keyof typeof Threshold2];

export const threshold2: core.serialization.Schema<any, Threshold2> = core.serialization.enum_([
  'low',
  'medium',
  'high',
]);
