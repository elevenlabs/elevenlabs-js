import * as core from '../../core';

export const MetronomeUsageColumnFilterOperation = {
  Eq: 'eq',
  In: 'in',
  Neq: 'neq',
  NotIn: 'not_in',
} as const;

export type MetronomeUsageColumnFilterOperation =
  (typeof MetronomeUsageColumnFilterOperation)[keyof typeof MetronomeUsageColumnFilterOperation];

export const metronomeUsageColumnFilterOperation: core.serialization.Schema<
  any,
  MetronomeUsageColumnFilterOperation
> = core.serialization.enum_(['eq', 'in', 'neq', 'not_in']);
